/**
 * Fix data issues for labs and electives
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Classroom = require('./src/models/Classroom');
const Teacher = require('./src/models/Teacher');
const Subject = require('./src/models/Subject');
const ElectiveGroup = require('./src/models/ElectiveGroup');

async function fixData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected\n');
    
    // Fix 1: Increase lab room capacities
    console.log('=== Fixing Lab Room Capacities ===');
    const labRooms = await Classroom.find({ type: 'lab' });
    for (const room of labRooms) {
      room.capacity = 70; // Increase to accommodate class sizes
      await room.save();
      console.log(`✓ Updated ${room.name} capacity to 70`);
    }
    
    // Fix 2: Set teacher availability
    console.log('\n=== Fixing Teacher Availability ===');
    const timeSlots = [
      '9:00-10:00',
      '10:00-11:00',
      '11:00-12:00',
      '12:00-1:00',
      '1:00-2:00',
      '2:00-3:00',
      '3:00-4:00'
    ];
    const workingDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    
    const teachers = await Teacher.find();
    for (const teacher of teachers) {
      const availability = {};
      workingDays.forEach(day => {
        availability[day] = [...timeSlots]; // Available all slots
      });
      teacher.availability = availability;
      await teacher.save();
      console.log(`✓ Set availability for ${teacher.name}`);
    }
    
    // Fix 3: Fix elective group - ensure it has 2 teachers
    console.log('\n=== Fixing Elective Groups ===');
    const electiveGroups = await ElectiveGroup.find().populate('subjectIds teacherIds');
    
    for (const group of electiveGroups) {
      console.log(`\nGroup with ${group.subjectIds.length} subjects`);
      
      // Get teachers from subjects
      const teacherIds = [];
      for (const subject of group.subjectIds) {
        const subjectPopulated = await subject.populate('teacherId');
        if (subjectPopulated.teacherId && !teacherIds.includes(subjectPopulated.teacherId._id.toString())) {
          teacherIds.push(subjectPopulated.teacherId._id);
        }
      }
      
      if (teacherIds.length > 0) {
        group.teacherIds = teacherIds;
        await group.save();
        console.log(`✓ Updated group with ${teacherIds.length} teachers`);
      }
    }
    
    console.log('\n✅ All fixes applied!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixData();
