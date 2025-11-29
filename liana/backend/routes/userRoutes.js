const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/authMiddleware');

// @route   GET api/users/me
// @desc    Get current user's details
// @access  Private (any authenticated user)
router.get('/me', authenticateToken, (req, res) => {
  // req.user is attached by authenticateToken middleware
  // It contains { id, username, role }
  if (!req.user) {
    return res.status(400).json({ msg: 'User details not found in token' });
  }
  res.json(req.user);
});

module.exports = router;
