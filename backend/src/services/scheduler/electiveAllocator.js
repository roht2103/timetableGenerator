const ElectiveGroup = require('../../models/ElectiveGroup');

/**
 * Elective Allocator Service
 * Handles allocation of elective subjects which run in parallel
 * Multiple electives for the same class must be scheduled simultaneously in different rooms
 */

/**
 * Allocate electives for all classes
 * Electives in a group must be scheduled at the same time in parallel rooms
 */
async function allocateElectives(classes, subjects, teachers, classrooms, timeSlots, workingDays, globalSchedule) {
  const electiveAllocations = [];
  
  // Fetch all elective groups
  const electiveGroups = await ElectiveGroup.find()
    .populate('classIds')
    .populate('subjectIds')
    .populate('teacherIds')
    .populate('roomIds');
  
  console.log(`  Found ${electiveGroups.length} elective groups to allocate`);
  
  if (electiveGroups.length === 0) {
    return electiveAllocations;
  }
  
  // Allocate each elective group
  for (const group of electiveGroups) {
    let allocated = false;
    
    // Try to find a common slot for all electives in the group
    for (const day of workingDays) {
      if (allocated) break;
      
      for (const slot of timeSlots) {
        // Check if this slot works for the entire group
        if (canAllocateElectiveGroup(group, day, slot, globalSchedule)) {
          // Allocate the entire group to this slot
          const allocation = allocateGroupToSlot(group, day, slot, globalSchedule, classrooms);
          
          if (allocation.success) {
            electiveAllocations.push({
              group,
              day,
              slot,
              allocations: allocation.allocations
            });
            
            allocated = true;
            console.log(`  ✓ Allocated elective group on ${day} ${slot}`);
            break;
          }
        }
      }
    }
    
    if (!allocated) {
      console.warn(`  ✗ Could not allocate elective group with ${group.subjectIds.length} subjects`);
    }
  }
  
  return electiveAllocations;
}

/**
 * Find a common slot where all teachers and rooms are available
 */
function findCommonSlot(electiveGroup, schedule, timeSlots, workingDays) {
  for (const day of workingDays) {
    for (const slot of timeSlots) {
      if (canAllocateElectiveGroup(electiveGroup, day, slot, schedule)) {
        return { day, slot };
      }
    }
  }
  return null;
}

/**
 * Check if all resources are available for elective group allocation
 */
function canAllocateElectiveGroup(electiveGroup, day, slot, schedule) {
  // Check if all classes in the group are free
  for (const classData of electiveGroup.classIds) {
    const classId = classData._id.toString();
    if (schedule.classes[classId] && schedule.classes[classId][day] && schedule.classes[classId][day][slot]) {
      return false; // Class already has something scheduled
    }
  }
  
  // Check if all teachers are available
  for (const teacher of electiveGroup.teacherIds) {
    const teacherId = teacher._id.toString();
    
    // Check teacher availability preferences
    if (teacher.availability && teacher.availability[day]) {
      const isAvailable = teacher.availability[day].includes(slot);
      if (!isAvailable) {
        return false;
      }
    }
    
    // Check if teacher is already assigned
    if (schedule.teachers[teacherId] && schedule.teachers[teacherId][day] && schedule.teachers[teacherId][day][slot]) {
      return false; // Teacher conflict
    }
  }
  
  // Check if enough rooms are available
  const roomsNeeded = electiveGroup.subjectIds.length;
  let availableRooms = 0;
  
  for (const room of electiveGroup.roomIds) {
    const roomId = room._id.toString();
    const isRoomFree = !schedule.rooms[roomId] || 
                       !schedule.rooms[roomId][day] || 
                       !schedule.rooms[roomId][day][slot];
    
    if (isRoomFree) {
      availableRooms++;
    }
  }
  
  return availableRooms >= roomsNeeded;
}

/**
 * Allocate all electives in a group to the same time slot with different rooms
 */
function allocateGroupToSlot(electiveGroup, day, slot, schedule, allClassrooms) {
  const allocations = [];
  
  // Get available rooms from the group's designated rooms
  const availableGroupRooms = electiveGroup.roomIds.filter(room => {
    const roomId = room._id.toString();
    return !schedule.rooms[roomId] || 
           !schedule.rooms[roomId][day] || 
           !schedule.rooms[roomId][day][slot];
  });
  
  // If not enough rooms in the group, find additional rooms
  let availableRooms = [...availableGroupRooms];
  
  if (availableRooms.length < electiveGroup.subjectIds.length) {
    const additionalRooms = allClassrooms.filter(room => {
      const roomId = room._id.toString();
      const isNotInGroup = !electiveGroup.roomIds.some(r => r._id.toString() === roomId);
      const isFree = !schedule.rooms[roomId] || 
                     !schedule.rooms[roomId][day] || 
                     !schedule.rooms[roomId][day][slot];
      return isNotInGroup && isFree && room.type === 'classroom';
    });
    
    availableRooms = [...availableRooms, ...additionalRooms];
  }
  
  if (availableRooms.length < electiveGroup.subjectIds.length) {
    return { success: false, allocations: [] };
  }
  
  // Allocate each elective to a different room
  for (let i = 0; i < electiveGroup.subjectIds.length; i++) {
    const subject = electiveGroup.subjectIds[i];
    const teacher = electiveGroup.teacherIds[i];
    const room = availableRooms[i];
    
    // Allocate to all classes in the group
    for (const classData of electiveGroup.classIds) {
      const classId = classData._id.toString();
      const teacherId = teacher._id.toString();
      const roomId = room._id.toString();
      
      const allocation = {
        subject: subject._id,
        teacher: teacher._id,
        room: room._id,
        slot: slot
      };
      
      // Update class schedule
      if (!schedule.classes[classId]) schedule.classes[classId] = {};
      if (!schedule.classes[classId][day]) schedule.classes[classId][day] = {};
      schedule.classes[classId][day][slot] = allocation;
      
      // Update teacher schedule
      if (!schedule.teachers[teacherId]) schedule.teachers[teacherId] = {};
      if (!schedule.teachers[teacherId][day]) schedule.teachers[teacherId][day] = {};
      schedule.teachers[teacherId][day][slot] = {
        class: classData._id,
        subject: subject._id,
        room: room._id
      };
      
      // Update room schedule
      if (!schedule.rooms[roomId]) schedule.rooms[roomId] = {};
      if (!schedule.rooms[roomId][day]) schedule.rooms[roomId][day] = {};
      schedule.rooms[roomId][day][slot] = {
        class: classData._id,
        subject: subject._id,
        teacher: teacher._id
      };
      
      allocations.push({
        class: classData,
        subject: subject,
        teacher: teacher,
        room: room
      });
    }
  }
  
  return { success: true, allocations };
}

module.exports = {
  allocateElectives,
  findCommonSlot,
  canAllocateElectiveGroup,
  allocateGroupToSlot
};
