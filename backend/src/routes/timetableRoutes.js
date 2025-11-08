const express = require('express');
const router = express.Router();
const timetableController = require('../controllers/timetableController');

router.post('/generate', timetableController.generateTimetable);
router.get('/', timetableController.getAllTimetables);
router.get('/class/:classId', timetableController.getTimetableByClass);
router.delete('/:id', timetableController.deleteTimetable);

module.exports = router;
