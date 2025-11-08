const mongoose = require('mongoose');

const electiveGroupSchema = new mongoose.Schema({
  groupName: {
    type: String,
    required: true,
    trim: true
  },
  classIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class'
  }],
  subjectIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject'
  }],
  teacherIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher'
  }],
  roomIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Classroom'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('ElectiveGroup', electiveGroupSchema);
