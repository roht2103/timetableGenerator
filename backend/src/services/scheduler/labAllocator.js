/**
 * Lab Allocator Service
 * Handles allocation of lab sessions which require continuous time slots
 */

/**
 * Allocate labs for all classes
 * Labs typically need 2-3 continuous slots
 */
async function allocateLabs(classes, subjects, teachers, classrooms, timeSlots, workingDays, globalSchedule) {
  const labAllocations = [];
  
  // Filter lab subjects
  const labSubjects = subjects.filter(s => s.type === 'lab');
  
  console.log(`  Found ${labSubjects.length} lab subjects to allocate`);
  
  // Filter lab classrooms
  const labRooms = classrooms.filter(r => r.type === 'lab');
  
  if (labRooms.length === 0) {
    console.warn('  No lab rooms available, skipping lab allocation');
    return labAllocations;
  }
  
  // Allocate each lab subject
  for (const labSubject of labSubjects) {
    const duration = 2; // Lab sessions typically need 2 continuous hours
    let allocated = false;
    
    // Find the class for this lab
    const classData = classes.find(c => 
      labSubject.classId && c._id.toString() === labSubject.classId.toString()
    );
    
    if (!classData) {
      console.warn(`  No class found for lab subject ${labSubject.name}`);
      continue;
    }
    
    // Try to find continuous slots
    for (const day of workingDays) {
      if (allocated) break;
      
      const availableBlocks = findContinuousSlots(
        duration,
        day,
        timeSlots,
        classData,
        labSubject,
        globalSchedule,
        labRooms
      );
      
      if (availableBlocks.length > 0) {
        const { startSlot, slots, room } = availableBlocks[0];
        
        // Allocate all continuous slots
        slots.forEach(slot => {
          const classId = classData._id.toString();
          const teacherId = labSubject.teacherId._id.toString();
          const roomId = room._id.toString();
          
          const allocation = {
            subject: labSubject._id,
            teacher: labSubject.teacherId._id,
            room: room._id,
            slot: slot
          };
          
          // Update schedules
          globalSchedule.classes[classId][day][slot] = allocation;
          
          if (!globalSchedule.teachers[teacherId]) globalSchedule.teachers[teacherId] = {};
          if (!globalSchedule.teachers[teacherId][day]) globalSchedule.teachers[teacherId][day] = {};
          globalSchedule.teachers[teacherId][day][slot] = {
            class: classData._id,
            subject: labSubject._id,
            room: room._id
          };
          
          if (!globalSchedule.rooms[roomId]) globalSchedule.rooms[roomId] = {};
          if (!globalSchedule.rooms[roomId][day]) globalSchedule.rooms[roomId][day] = {};
          globalSchedule.rooms[roomId][day][slot] = {
            class: classData._id,
            subject: labSubject._id,
            teacher: labSubject.teacherId._id
          };
        });
        
        labAllocations.push({
          subject: labSubject,
          class: classData,
          day,
          slots,
          room
        });
        
        allocated = true;
        console.log(`  ✓ Allocated lab: ${labSubject.name} on ${day} (${slots.join(', ')})`);
      }
    }
    
    if (!allocated) {
      console.warn(`  ✗ Could not allocate lab: ${labSubject.name}`);
    }
  }
  
  return labAllocations;
}

/**
 * Find continuous available slots for a lab session
 */
function findContinuousSlots(duration, day, timeSlots, classData, labSubject, schedule, labRooms) {
  const availableBlocks = [];
  
  // Check each possible starting position
  for (let i = 0; i <= timeSlots.length - duration; i++) {
    const slots = timeSlots.slice(i, i + duration);
    
    // Check if all slots are available for class, teacher, and at least one room
    const classId = classData._id.toString();
    const teacherId = labSubject.teacherId._id.toString();
    
    // Check class availability
    const classAvailable = slots.every(slot => 
      !schedule.classes[classId][day][slot]
    );
    
    if (!classAvailable) continue;
    
    // Check teacher availability
    const teacherAvailable = slots.every(slot => {
      if (!schedule.teachers[teacherId]) return true;
      if (!schedule.teachers[teacherId][day]) return true;
      return !schedule.teachers[teacherId][day][slot];
    });
    
    if (!teacherAvailable) continue;
    
    // Find a lab room that's available for all slots
    for (const room of labRooms) {
      if (room.capacity < classData.strength) continue;
      
      const roomId = room._id.toString();
      const roomAvailable = slots.every(slot => {
        if (!schedule.rooms[roomId]) return true;
        if (!schedule.rooms[roomId][day]) return true;
        return !schedule.rooms[roomId][day][slot];
      });
      
      if (roomAvailable) {
        availableBlocks.push({
          startSlot: slots[0],
          slots,
          room
        });
        break; // Found a suitable room, no need to check others
      }
    }
  }
  
  return availableBlocks;
}

/**
 * Check if a lab can be allocated to specific slots
 */
function canAllocateLab(labSubject, classData, day, startSlot, duration, schedule, labRooms) {
  // This function can be used for additional validation if needed
  const timeSlots = Object.keys(schedule.classes[classData._id.toString()][day]);
  const startIndex = timeSlots.indexOf(startSlot);
  
  if (startIndex === -1 || startIndex + duration > timeSlots.length) {
    return false;
  }
  
  return findContinuousSlots(duration, day, timeSlots, classData, labSubject, schedule, labRooms).length > 0;
}

module.exports = {
  allocateLabs,
  findContinuousSlots,
  canAllocateLab
};
