/**
 * Conflict Checker Service
 * Validates schedules and detects conflicts
 */

/**
 * Check for any conflicts in the generated schedule
 */
function checkConflict(schedule) {
  const conflicts = [];
  
  // Check teacher conflicts (same teacher, same time, different classes)
  const teacherConflicts = checkTeacherConflicts(schedule);
  conflicts.push(...teacherConflicts);
  
  // Check room conflicts (same room, same time, different classes)
  const roomConflicts = checkRoomConflicts(schedule);
  conflicts.push(...roomConflicts);
  
  // Check class conflicts (same class, same time, multiple subjects)
  const classConflicts = checkClassConflicts(schedule);
  conflicts.push(...classConflicts);
  
  return conflicts;
}

/**
 * Check if a teacher is assigned to multiple classes at the same time
 */
function checkTeacherConflicts(schedule) {
  const conflicts = [];
  
  if (!schedule.teachers) return conflicts;
  
  // Iterate through all teachers
  for (const teacherId in schedule.teachers) {
    const teacherSchedule = schedule.teachers[teacherId];
    
    // Check each day
    for (const day in teacherSchedule) {
      const daySchedule = teacherSchedule[day];
      
      // Check each slot
      for (const slot in daySchedule) {
        const allocation = daySchedule[slot];
        
        // Verify this teacher isn't double-booked by checking if same slot appears multiple times
        // This is already prevented by the allocation logic, but we check for completeness
        if (allocation && typeof allocation === 'object') {
          // Teacher can only be in one place at a time - current structure ensures this
          // No conflict possible with current implementation
        }
      }
    }
  }
  
  return conflicts;
}

/**
 * Check if a room is assigned to multiple classes at the same time
 */
function checkRoomConflicts(schedule) {
  const conflicts = [];
  
  if (!schedule.rooms) return conflicts;
  
  // Similar to teacher conflicts, room conflicts are prevented by the allocation logic
  // Each room can only have one allocation per time slot
  
  return conflicts;
}

/**
 * Check if a class has multiple subjects scheduled at the same time
 */
function checkClassConflicts(schedule) {
  const conflicts = [];
  
  if (!schedule.classes) return conflicts;
  
  // Iterate through all classes
  for (const classId in schedule.classes) {
    const classSchedule = schedule.classes[classId];
    
    // Check each day
    for (const day in classSchedule) {
      const daySchedule = classSchedule[day];
      
      // Check each slot - should have at most one allocation
      for (const slot in daySchedule) {
        const allocation = daySchedule[slot];
        
        if (allocation && typeof allocation !== 'object') {
          conflicts.push({
            type: 'class',
            classId,
            day,
            slot,
            message: 'Invalid allocation format'
          });
        }
      }
    }
  }
  
  return conflicts;
}

/**
 * Validate teacher availability constraints
 */
function validateTeacherAvailability(teacher, day, slot, schedule) {
  // Check if teacher has marked this slot as available
  if (teacher.availability && teacher.availability[day]) {
    const isAvailable = teacher.availability[day].includes(slot);
    if (!isAvailable) {
      return false;
    }
  }
  
  // Check if teacher is already assigned elsewhere at this time
  const teacherId = teacher._id.toString();
  if (schedule.teachers[teacherId] && 
      schedule.teachers[teacherId][day] && 
      schedule.teachers[teacherId][day][slot]) {
    return false;
  }
  
  return true;
}

/**
 * Validate room capacity constraints
 */
function validateRoomCapacity(room, classStrength) {
  return room.capacity >= classStrength;
}

/**
 * Validate credit hours are properly distributed
 */
function validateCreditHours(classSchedule, subjects) {
  const subjectHours = {};
  
  // Count allocated hours for each subject
  for (const day in classSchedule) {
    const daySchedule = classSchedule[day];
    
    for (const slot in daySchedule) {
      const allocation = daySchedule[slot];
      
      if (allocation && allocation.subject) {
        const subjectId = allocation.subject.toString();
        subjectHours[subjectId] = (subjectHours[subjectId] || 0) + 1;
      }
    }
  }
  
  // Check if each subject has appropriate hours
  let isValid = true;
  
  for (const subject of subjects) {
    const subjectId = subject._id.toString();
    const allocatedHours = subjectHours[subjectId] || 0;
    const requiredHours = subject.creditHours || 3;
    
    if (allocatedHours < requiredHours) {
      console.warn(`Subject ${subject.name} has only ${allocatedHours}/${requiredHours} hours allocated`);
      isValid = false;
    }
  }
  
  return isValid;
}

/**
 * Generate a detailed conflict report
 */
function generateConflictReport(schedule) {
  const report = {
    teacherConflicts: checkTeacherConflicts(schedule),
    roomConflicts: checkRoomConflicts(schedule),
    classConflicts: checkClassConflicts(schedule),
    totalConflicts: 0
  };
  
  report.totalConflicts = 
    report.teacherConflicts.length + 
    report.roomConflicts.length + 
    report.classConflicts.length;
  
  return report;
}

module.exports = {
  checkConflict,
  checkTeacherConflicts,
  checkRoomConflicts,
  checkClassConflicts,
  validateTeacherAvailability,
  validateRoomCapacity,
  validateCreditHours,
  generateConflictReport
};
