/**
 * Script to update subjects with classId and fix teacher availability
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Class = require('./src/models/Class');
const Subject = require('./src/models/Subject');
const Teacher = require('./src/models/Teacher');

async function updateData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB\n');
    
    const classes = await Class.find();
    const subjects = await Subject.find();
    const teachers = await Teacher.find();
    
    if (classes.length === 0) {
      console.log('No classes found!');
      process.exit(0);
    }
    
    const classA = classes.find(c => c.name === 'FY-A');
    const classB = classes.find(c => c.name === 'FY-B');
    
    console.log('=== Updating Subjects with Class Assignments ===');
    
    // Assign subjects to classes
    const mathSubject = subjects.find(s => s.name === 'Mathematics');
    const physicsSubject = subjects.find(s => s.name === 'Physics');
    const physicsLab = subjects.find(s => s.name === 'Physics Lab');
    const dsSubject = subjects.find(s => s.name === 'Data Structures');
    const dsLab = subjects.find(s => s.name === 'DS Lab');
    
    // Assign to Class A
    if (mathSubject) {
      mathSubject.classId = classA._id;
      await mathSubject.save();
      console.log(`✓ Assigned Mathematics to ${classA.name}`);
    }
    
    if (physicsSubject) {
      physicsSubject.classId = classA._id;
      await physicsSubject.save();
      console.log(`✓ Assigned Physics to ${classA.name}`);
    }
    
    if (physicsLab) {
      physicsLab.classId = classA._id;
      await physicsLab.save();
      console.log(`✓ Assigned Physics Lab to ${classA.name}`);
    }
    
    // Assign to Class B
    if (dsSubject) {
      dsSubject.classId = classB._id;
      await dsSubject.save();
      console.log(`✓ Assigned Data Structures to ${classB.name}`);
    }
    
    if (dsLab) {
      dsLab.classId = classB._id;
      await dsLab.save();
      console.log(`✓ Assigned DS Lab to ${classB.name}`);
    }
    
    console.log('\n=== Updating Teacher Availability ===');
    
    // Define time slots
    const timeSlots = [
      '9:00-10:00',
      '10:00-11:00',
      '11:00-12:00',
      '12:00-1:00',
      '1:00-2:00',
      '2:00-3:00',
      '3:00-4:00'
    ];
    
    const workingDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    // Update all teachers to be available all times
    for (const teacher of teachers) {
      const availability = {};
      workingDays.forEach(day => {
        availability[day] = [...timeSlots];
      });
      
      teacher.availability = availability;
      await teacher.save();
      console.log(`✓ Updated availability for ${teacher.name}`);
    }
    
    console.log('\n✓ Data update completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

updateData();
