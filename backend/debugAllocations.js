/**
 * Debug why labs and electives aren't being allocated
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Class = require('./src/models/Class');
const Subject = require('./src/models/Subject');
const Teacher = require('./src/models/Teacher');
const Classroom = require('./src/models/Classroom');
const ElectiveGroup = require('./src/models/ElectiveGroup');

async function debug() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected\n');
    
    // Check lab subjects
    const labSubjects = await Subject.find({ type: 'lab' }).populate('teacherId classId');
    console.log('=== Lab Subjects ===');
    labSubjects.forEach(s => {
      console.log(`- ${s.name}`);
      console.log(`  Teacher: ${s.teacherId?.name || 'MISSING'}`);
      console.log(`  Class: ${s.classId?.name || 'NOT ASSIGNED'}`);
      console.log(`  Credit Hours: ${s.creditHours}`);
    });
    
    // Check lab rooms
    const labRooms = await Classroom.find({ type: 'lab' });
    console.log(`\n=== Lab Rooms (${labRooms.length}) ===`);
    labRooms.forEach(r => {
      console.log(`- ${r.name} (Capacity: ${r.capacity})`);
    });
    
    // Check classes
    const classes = await Class.find();
    console.log(`\n=== Classes ===`);
    classes.forEach(c => {
      console.log(`- ${c.name} (Strength: ${c.strength})`);
    });
    
    // Check elective groups
    const electiveGroups = await ElectiveGroup.find()
      .populate('classIds subjectIds teacherIds roomIds');
    console.log(`\n=== Elective Groups (${electiveGroups.length}) ===`);
    electiveGroups.forEach((g, i) => {
      console.log(`\nGroup ${i + 1}:`);
      console.log(`  Classes: ${g.classIds.map(c => c?.name || 'MISSING').join(', ')}`);
      console.log(`  Subjects: ${g.subjectIds.map(s => s?.name || 'MISSING').join(', ')}`);
      console.log(`  Teachers: ${g.teacherIds.map(t => t?.name || 'MISSING').join(', ')}`);
      console.log(`  Rooms: ${g.roomIds.map(r => r?.name || 'MISSING').join(', ')}`);
    });
    
    // Check teacher availability
    const teachers = await Teacher.find();
    console.log(`\n=== Teacher Availability ===`);
    teachers.forEach(t => {
      const monSlots = t.availability?.Monday || [];
      console.log(`- ${t.name}: ${monSlots.length} slots on Monday`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

debug();
