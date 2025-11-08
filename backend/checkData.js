/**
 * Script to check database contents
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Class = require('./src/models/Class');
const Subject = require('./src/models/Subject');
const Teacher = require('./src/models/Teacher');
const Classroom = require('./src/models/Classroom');

async function checkData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB\n');
    
    const classes = await Class.find();
    console.log(`=== Classes (${classes.length}) ===`);
    classes.forEach(c => console.log(`  - ${c.name} (ID: ${c._id})`));
    
    const subjects = await Subject.find().populate('teacherId');
    console.log(`\n=== Subjects (${subjects.length}) ===`);
    subjects.forEach(s => {
      console.log(`  - ${s.name} [${s.type}] (Credits: ${s.creditHours})`);
      console.log(`    Teacher: ${s.teacherId?.name || 'None'}`);
      console.log(`    ClassId field: ${s.classId || 'Not set'}`);
      console.log(`    Subject ID: ${s._id}`);
    });
    
    const teachers = await Teacher.find();
    console.log(`\n=== Teachers (${teachers.length}) ===`);
    teachers.forEach(t => {
      console.log(`  - ${t.name}`);
      console.log(`    Availability:`, t.availability || 'Not set');
    });
    
    const rooms = await Classroom.find();
    console.log(`\n=== Classrooms (${rooms.length}) ===`);
    rooms.forEach(r => console.log(`  - ${r.name} [${r.type}] (Capacity: ${r.capacity})`));
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkData();
