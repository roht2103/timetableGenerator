const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: String,
    required: true,
    enum: ['FY', 'SY', 'TY', 'Final Year']
  },
  division: {
    type: String,
    required: true,
    trim: true
  },
  strength: {
    type: Number,
    required: true,
    min: 1
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Class', classSchema);
