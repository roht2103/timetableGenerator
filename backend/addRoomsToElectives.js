/**
 * Add more rooms to elective group
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Classroom = require('./src/models/Classroom');
const ElectiveGroup = require('./src/models/ElectiveGroup');

async function addRooms() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected\n');
    
    const rooms = await Classroom.find({ type: 'classroom' });
    const electiveGroup = await ElectiveGroup.findOne();
    
    if (electiveGroup) {
      // Add all classroom IDs to the elective group
      electiveGroup.roomIds = rooms.map(r => r._id);
      await electiveGroup.save();
      console.log(`✓ Added ${rooms.length} rooms to elective group`);
      console.log(`  Rooms: ${rooms.map(r => r.name).join(', ')}`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

addRooms();
