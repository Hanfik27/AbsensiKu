const router = require('express').Router();

const attendanceController = require('../controllers/attendanceController');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

// Get all attendance records (admin only for full list)
router.get('/', auth, attendanceController.getAll);

// Create new attendance record (employees submit their own)
router.post('/', auth, attendanceController.create);

// Update attendance record (admin only)
router.put('/:id', auth, adminOnly, attendanceController.update);

// Delete attendance record (admin only)
router.delete('/:id', auth, adminOnly, attendanceController.delete);

module.exports = router;
