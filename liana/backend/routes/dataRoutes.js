const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/authMiddleware');

// @route   GET api/data/staff-accountant
// @desc    Get data accessible by staff or accountant
// @access  Private (Staff or Accountant)
router.get('/staff-accountant', [authenticateToken, authorize(['staff', 'accountant'])], (req, res) => {
  res.json({ msg: 'Welcome Staff/Accountant! This is your protected data.', user: req.user });
});

// @route GET api/data/all-users
// @desc Get data accessible by any authenticated user
// @access Private (Any role)
router.get('/all-users', authenticateToken, (req, res) => {
    res.json({ msg: 'This data is accessible to all authenticated users.', user: req.user });
});


module.exports = router;
