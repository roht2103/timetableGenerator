const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  slot: {
    type: String,
    required: true
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject'
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Classroom'
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher'
  }
}, { _id: false });

const timetableSchema = new mongoose.Schema({
  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  weekSchedule: {
    Monday: [slotSchema],
    Tuesday: [slotSchema],
    Wednesday: [slotSchema],
    Thursday: [slotSchema],
    Friday: [slotSchema],
    Saturday: [slotSchema]
  },
  generatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Timetable', timetableSchema);
