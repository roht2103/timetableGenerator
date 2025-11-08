/**
 * Display generated timetables in a readable format
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Timetable = require('./src/models/Timetable');
const Class = require('./src/models/Class');
const Subject = require('./src/models/Subject');
const Teacher = require('./src/models/Teacher');
const Classroom = require('./src/models/Classroom');

async function viewTimetables() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const timetables = await Timetable.find()
      .populate('classId')
      .populate({
        path: 'weekSchedule.Monday.subject weekSchedule.Tuesday.subject weekSchedule.Wednesday.subject weekSchedule.Thursday.subject weekSchedule.Friday.subject weekSchedule.Saturday.subject'
      })
      .populate({
        path: 'weekSchedule.Monday.teacher weekSchedule.Tuesday.teacher weekSchedule.Wednesday.teacher weekSchedule.Thursday.teacher weekSchedule.Friday.teacher weekSchedule.Saturday.teacher'
      })
      .populate({
        path: 'weekSchedule.Monday.room weekSchedule.Tuesday.room weekSchedule.Wednesday.room weekSchedule.Thursday.room weekSchedule.Friday.room weekSchedule.Saturday.room'
      });
    
    for (const tt of timetables) {
      console.log('\n' + '='.repeat(80));
      console.log(`TIMETABLE FOR: ${tt.classId.name}`);
      console.log('='.repeat(80));
      
      const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      
      for (const day of days) {
        const daySchedule = tt.weekSchedule[day];
        if (!daySchedule || daySchedule.length === 0) continue;
        
        console.log(`\n${day}:`);
        console.log('-'.repeat(80));
        
        daySchedule.forEach(slot => {
          if (slot.subject) {
            console.log(`  ${slot.slot.padEnd(15)} | ${slot.subject.name.padEnd(25)} | ${slot.teacher.name.padEnd(15)} | ${slot.room.name}`);
          }
        });
      }
    }
    
    console.log('\n' + '='.repeat(80));
    console.log('✓ Timetable display complete!');
    console.log('='.repeat(80) + '\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

viewTimetables();
