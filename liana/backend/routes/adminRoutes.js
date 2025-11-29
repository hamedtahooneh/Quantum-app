const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/authMiddleware');

// @route   GET api/admin/data
// @desc    Get some admin-only data
// @access  Private (Admin only)
router.get('/data', [authenticateToken, authorize(['admin'])], (req, res) => {
  res.json({ msg: 'Welcome Admin! This is protected admin data.', user: req.user });
});

module.exports = router;
