const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  department: {
    type: String,
    required: true,
    trim: true
  },
  availability: {
    type: Map,
    of: [String],
    default: {
      Monday: [],
      Tuesday: [],
      Wednesday: [],
      Thursday: [],
      Friday: [],
      Saturday: []
    }
  },
  maxHoursPerWeek: {
    type: Number,
    required: true,
    default: 20
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Teacher', teacherSchema);
