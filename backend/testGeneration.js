/**
 * Test script to generate timetables
 * Run with: node testGeneration.js
 */

const mongoose = require('mongoose');
require('dotenv').config();
const { generateTimetable } = require('./src/services/scheduler/constraintSolver');

async function testTimetableGeneration() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB');
    
    console.log('\n=== Starting Timetable Generation ===\n');
    const timetables = await generateTimetable();
    
    console.log(`\n=== Generation Complete ===`);
    console.log(`Generated ${timetables.length} timetables`);
    
    // Display summary
    for (const tt of timetables) {
      await tt.populate('classId');
      console.log(`\n✓ Timetable for: ${tt.classId.name}`);
      
      let totalSlots = 0;
      let filledSlots = 0;
      
      for (const day in tt.weekSchedule) {
        const daySlots = tt.weekSchedule[day];
        if (Array.isArray(daySlots)) {
          totalSlots += daySlots.length;
          filledSlots += daySlots.filter(s => s.subject !== null).length;
        }
      }
      
      console.log(`  - Total slots: ${totalSlots}`);
      console.log(`  - Filled slots: ${filledSlots}`);
      console.log(`  - Empty slots: ${totalSlots - filledSlots}`);
      if (totalSlots > 0) {
        console.log(`  - Utilization: ${((filledSlots/totalSlots)*100).toFixed(1)}%`);
      }
    }
    
    console.log('\n✓ Test completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('\n✗ Error during timetable generation:');
    console.error(error);
    process.exit(1);
  }
}

testTimetableGeneration();
