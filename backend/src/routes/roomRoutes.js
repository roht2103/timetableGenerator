const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

router.get('/', roomController.getAllClassrooms);
router.get('/:id', roomController.getClassroomById);
router.post('/', roomController.createClassroom);
router.put('/:id', roomController.updateClassroom);
router.delete('/:id', roomController.deleteClassroom);

module.exports = router;
