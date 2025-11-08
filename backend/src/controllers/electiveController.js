const ElectiveGroup = require('../models/ElectiveGroup');

// Get all elective groups
exports.getAllElectiveGroups = async (req, res) => {
  try {
    const electiveGroups = await ElectiveGroup.find()
      .populate('classIds', 'name year division')
      .populate('subjectIds', 'name type')
      .populate('teacherIds', 'name department')
      .populate('roomIds', 'name type');
    
    res.status(200).json({
      success: true,
      data: electiveGroups
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching elective groups',
      error: error.message
    });
  }
};

// Get single elective group by ID
exports.getElectiveGroupById = async (req, res) => {
  try {
    const electiveGroup = await ElectiveGroup.findById(req.params.id)
      .populate('classIds', 'name year division')
      .populate('subjectIds', 'name type')
      .populate('teacherIds', 'name department')
      .populate('roomIds', 'name type');
    
    if (!electiveGroup) {
      return res.status(404).json({
        success: false,
        message: 'Elective group not found'
      });
    }
    res.status(200).json({
      success: true,
      data: electiveGroup
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching elective group',
      error: error.message
    });
  }
};

// Create new elective group
exports.createElectiveGroup = async (req, res) => {
  try {
    const electiveGroup = await ElectiveGroup.create(req.body);
    res.status(201).json({
      success: true,
      data: electiveGroup
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating elective group',
      error: error.message
    });
  }
};

// Update elective group
exports.updateElectiveGroup = async (req, res) => {
  try {
    const electiveGroup = await ElectiveGroup.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!electiveGroup) {
      return res.status(404).json({
        success: false,
        message: 'Elective group not found'
      });
    }
    res.status(200).json({
      success: true,
      data: electiveGroup
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating elective group',
      error: error.message
    });
  }
};

// Delete elective group
exports.deleteElectiveGroup = async (req, res) => {
  try {
    const electiveGroup = await ElectiveGroup.findByIdAndDelete(req.params.id);
    if (!electiveGroup) {
      return res.status(404).json({
        success: false,
        message: 'Elective group not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Elective group deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting elective group',
      error: error.message
    });
  }
};
