const express = require('express');
const router = express.Router();
const electiveController = require('../controllers/electiveController');

router.get('/', electiveController.getAllElectiveGroups);
router.get('/:id', electiveController.getElectiveGroupById);
router.post('/', electiveController.createElectiveGroup);
router.put('/:id', electiveController.updateElectiveGroup);
router.delete('/:id', electiveController.deleteElectiveGroup);

module.exports = router;
