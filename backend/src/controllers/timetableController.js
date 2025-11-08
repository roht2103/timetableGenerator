const Timetable = require('../models/Timetable');
const { generateTimetable } = require('../services/scheduler/constraintSolver');

// Generate timetable for all classes
exports.generateTimetable = async (req, res) => {
  try {
    // Call the constraint solver to generate timetable
    const timetables = await generateTimetable();
    
    res.status(200).json({
      success: true,
      message: 'Timetable generated successfully',
      data: timetables
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating timetable',
      error: error.message
    });
  }
};

// Get all timetables
exports.getAllTimetables = async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate('classId', 'name year division')
      .populate('weekSchedule.Monday.subject', 'name type')
      .populate('weekSchedule.Monday.room', 'name type')
      .populate('weekSchedule.Monday.teacher', 'name')
      .populate('weekSchedule.Tuesday.subject', 'name type')
      .populate('weekSchedule.Tuesday.room', 'name type')
      .populate('weekSchedule.Tuesday.teacher', 'name')
      .populate('weekSchedule.Wednesday.subject', 'name type')
      .populate('weekSchedule.Wednesday.room', 'name type')
      .populate('weekSchedule.Wednesday.teacher', 'name')
      .populate('weekSchedule.Thursday.subject', 'name type')
      .populate('weekSchedule.Thursday.room', 'name type')
      .populate('weekSchedule.Thursday.teacher', 'name')
      .populate('weekSchedule.Friday.subject', 'name type')
      .populate('weekSchedule.Friday.room', 'name type')
      .populate('weekSchedule.Friday.teacher', 'name')
      .populate('weekSchedule.Saturday.subject', 'name type')
      .populate('weekSchedule.Saturday.room', 'name type')
      .populate('weekSchedule.Saturday.teacher', 'name');
    
    res.status(200).json({
      success: true,
      data: timetables
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching timetables',
      error: error.message
    });
  }
};

// Get timetable by class ID
exports.getTimetableByClass = async (req, res) => {
  try {
    const timetable = await Timetable.findOne({ classId: req.params.classId })
      .populate('classId', 'name year division')
      .populate('weekSchedule.Monday.subject', 'name type')
      .populate('weekSchedule.Monday.room', 'name type')
      .populate('weekSchedule.Monday.teacher', 'name')
      .populate('weekSchedule.Tuesday.subject', 'name type')
      .populate('weekSchedule.Tuesday.room', 'name type')
      .populate('weekSchedule.Tuesday.teacher', 'name')
      .populate('weekSchedule.Wednesday.subject', 'name type')
      .populate('weekSchedule.Wednesday.room', 'name type')
      .populate('weekSchedule.Wednesday.teacher', 'name')
      .populate('weekSchedule.Thursday.subject', 'name type')
      .populate('weekSchedule.Thursday.room', 'name type')
      .populate('weekSchedule.Thursday.teacher', 'name')
      .populate('weekSchedule.Friday.subject', 'name type')
      .populate('weekSchedule.Friday.room', 'name type')
      .populate('weekSchedule.Friday.teacher', 'name')
      .populate('weekSchedule.Saturday.subject', 'name type')
      .populate('weekSchedule.Saturday.room', 'name type')
      .populate('weekSchedule.Saturday.teacher', 'name');
    
    if (!timetable) {
      return res.status(404).json({
        success: false,
        message: 'Timetable not found for this class'
      });
    }
    
    res.status(200).json({
      success: true,
      data: timetable
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching timetable',
      error: error.message
    });
  }
};

// Delete timetable
exports.deleteTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndDelete(req.params.id);
    if (!timetable) {
      return res.status(404).json({
        success: false,
        message: 'Timetable not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Timetable deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting timetable',
      error: error.message
    });
  }
};
