const Classroom = require('../models/Classroom');

// Get all classrooms
exports.getAllClassrooms = async (req, res) => {
  try {
    const classrooms = await Classroom.find();
    res.status(200).json({
      success: true,
      data: classrooms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching classrooms',
      error: error.message
    });
  }
};

// Get single classroom by ID
exports.getClassroomById = async (req, res) => {
  try {
    const classroom = await Classroom.findById(req.params.id);
    if (!classroom) {
      return res.status(404).json({
        success: false,
        message: 'Classroom not found'
      });
    }
    res.status(200).json({
      success: true,
      data: classroom
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching classroom',
      error: error.message
    });
  }
};

// Create new classroom
exports.createClassroom = async (req, res) => {
  try {
    const classroom = await Classroom.create(req.body);
    res.status(201).json({
      success: true,
      data: classroom
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating classroom',
      error: error.message
    });
  }
};

// Update classroom
exports.updateClassroom = async (req, res) => {
  try {
    const classroom = await Classroom.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!classroom) {
      return res.status(404).json({
        success: false,
        message: 'Classroom not found'
      });
    }
    res.status(200).json({
      success: true,
      data: classroom
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating classroom',
      error: error.message
    });
  }
};

// Delete classroom
exports.deleteClassroom = async (req, res) => {
  try {
    const classroom = await Classroom.findByIdAndDelete(req.params.id);
    if (!classroom) {
      return res.status(404).json({
        success: false,
        message: 'Classroom not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Classroom deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting classroom',
      error: error.message
    });
  }
};
