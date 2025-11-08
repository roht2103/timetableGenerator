const Class = require('../../models/Class');
const Subject = require('../../models/Subject');
const Teacher = require('../../models/Teacher');
const Classroom = require('../../models/Classroom');
const Timetable = require('../../models/Timetable');
const { allocateLabs } = require('./labAllocator');
const { allocateElectives } = require('./electiveAllocator');
const { checkConflict } = require('./conflictChecker');

/**
 * Generate timetable for all classes
 */
async function generateTimetable() {
  try {
    const classes = await Class.find();
    const subjects = await Subject.find().populate('teacherId');
    const teachers = await Teacher.find();
    const classrooms = await Classroom.find();

    const timeSlots = [
      '9:00-10:00', '10:00-11:00', '11:00-12:00',
      '12:00-1:00', '1:00-2:00', '2:00-3:00', '3:00-4:00'
    ];

    const workingDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    // ✅ Initialize global schedule grids properly (rooms + teachers + classes)
    const globalSchedule = initializeGlobalSchedule(classes, teachers, classrooms, workingDays, timeSlots);

    console.log("\n📌 Step 1: Allocating Labs...");
    await allocateLabs(classes, subjects, teachers, classrooms, timeSlots, workingDays, globalSchedule);

    console.log("\n📌 Step 2: Allocating Electives...");
    await allocateElectives(classes, subjects, teachers, classrooms, timeSlots, workingDays, globalSchedule);

    console.log("\n📌 Step 3: Allocating Theory Subjects...");
    for (const classData of classes) {
      const classSubjects = subjects.filter(s => s.classId?.toString() === classData._id.toString() && s.type === 'theory');

      const subjectAllocations = classSubjects.map(subject => ({
        subject,
        hoursNeeded: subject.creditHours,
        hoursAllocated: 0
      }));

      await backtrackAllocate(classData, subjectAllocations, globalSchedule, {
        timeSlots,
        workingDays,
        classrooms,
        teachers
      });
    }

    console.log("\n📌 Step 4: Validating Conflicts...");
    checkConflict(globalSchedule);

    console.log("\n📌 Step 5: Saving Timetables...");
    const timetables = await saveTimetables(classes, globalSchedule, workingDays, timeSlots);

    console.log("\n✅ Timetable Generated Successfully!");
    return timetables;

  } catch (err) {
    console.error("❌ Error Generating Timetable:", err);
    throw err;
  }
}

/**
 * Initialize schedule matrices
 */
function initializeGlobalSchedule(classes, teachers, classrooms, workingDays, timeSlots) {
  const schedule = { classes: {}, teachers: {}, rooms: {} };

  // Class schedule
  classes.forEach(cls => {
    schedule.classes[cls._id] = {};
    workingDays.forEach(day => {
      schedule.classes[cls._id][day] = {};
      timeSlots.forEach(slot => {
        schedule.classes[cls._id][day][slot] = null;
      });
    });
  });

  // Teacher schedule
  teachers.forEach(t => {
    schedule.teachers[t._id] = {};
    workingDays.forEach(day => {
      schedule.teachers[t._id][day] = {};
      timeSlots.forEach(slot => {
        schedule.teachers[t._id][day][slot] = null;
      });
    });
  });

  // Room schedule
  classrooms.forEach(r => {
    schedule.rooms[r._id] = {};
    workingDays.forEach(day => {
      schedule.rooms[r._id][day] = {};
      timeSlots.forEach(slot => {
        schedule.rooms[r._id][day][slot] = null;
      });
    });
  });

  return schedule;
}

/**
 * Backtracking Allocation
 */
async function backtrackAllocate(classData, subjectAllocations, schedule, ctx) {
  const pending = subjectAllocations.find(sa => sa.hoursAllocated < sa.hoursNeeded);
  if (!pending) return true;

  const { subject } = pending;

  // Create list of all (day, slot) pairs and shuffle to distribute better
  const daySlotPairs = [];
  for (const day of ctx.workingDays) {
    for (const slot of ctx.timeSlots) {
      daySlotPairs.push({ day, slot });
    }
  }

  // Sort pairs by day occupancy to prefer less busy days
  const classId = classData._id.toString();
  daySlotPairs.sort((a, b) => {
    const countA = countFilledSlots(schedule.classes[classId][a.day]);
    const countB = countFilledSlots(schedule.classes[classId][b.day]);
    return countA - countB;
  });

  for (const { day, slot } of daySlotPairs) {
    if (canAllocate(classData, subject, day, slot, schedule)) {
      const room = findAvailableRoom(classData, subject, day, slot, schedule, ctx.classrooms);
      if (room) {
        allocateSlot(classData, subject, day, slot, room, schedule);
        pending.hoursAllocated++;

        if (await backtrackAllocate(classData, subjectAllocations, schedule, ctx))
          return true;

        deallocateSlot(classData, subject, day, slot, room, schedule);
        pending.hoursAllocated--;
      }
    }
  }
  return false;
}

function countFilledSlots(daySchedule) {
  let count = 0;
  for (const slot in daySchedule) {
    if (daySchedule[slot] !== null) count++;
  }
  return count;
}

function canAllocate(classData, subject, day, slot, schedule) {
  if (schedule.classes[classData._id][day][slot]) return false;
  if (!schedule.teachers[subject.teacherId._id][day][slot] === null) return false;
  return true;
}

function findAvailableRoom(classData, subject, day, slot, schedule, classrooms) {
  return classrooms.find(room =>
    room.capacity >= classData.strength &&
    room.type === 'classroom' &&
    schedule.rooms[room._id][day][slot] === null
  );
}

function allocateSlot(classData, subject, day, slot, room, schedule) {
  schedule.classes[classData._id][day][slot] = {
    subject: subject._id,
    subjectName: subject.name,
    teacher: subject.teacherId._id,
    teacherName: subject.teacherId.name,
    room: room._id,
    roomName: room.name
  };

  schedule.teachers[subject.teacherId._id][day][slot] = classData._id;
  schedule.rooms[room._id][day][slot] = classData._id;
}

function deallocateSlot(classData, subject, day, slot, room, schedule) {
  schedule.classes[classData._id][day][slot] = null;
  schedule.teachers[subject.teacherId._id][day][slot] = null;
  schedule.rooms[room._id][day][slot] = null;
}


/**
 * Save timetable
 */
async function saveTimetables(classes, schedule, workingDays, timeSlots) {
  const timetables = [];

  for (const classData of classes) {
    const classId = classData._id.toString();
    const formatted = {};

    for (const day of workingDays) {
      formatted[day] = timeSlots.map(slot => {
        const allocation = schedule.classes[classId][day][slot];
        
        if (allocation) {
          // Allocation exists - include the slot time
          return {
            slot,
            subject: allocation.subject,
            teacher: allocation.teacher,
            room: allocation.room
          };
        } else {
          // Empty slot
          return {
            slot,
            subject: null,
            teacher: null,
            room: null
          };
        }
      });
    }

    await Timetable.deleteMany({ classId: classData._id });

    timetables.push(await Timetable.create({
      classId: classData._id,
      weekSchedule: formatted
    }));
  }

  return timetables;
}


module.exports = { generateTimetable };
