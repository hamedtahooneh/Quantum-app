const express = require('express');
const router = express.Router();
const User = require('../models/User'); // User model
const { authenticateToken, authorize } = require('../middleware/authMiddleware');

// @route   GET api/admin/users
// @desc    Get all users (for admin)
// @access  Private (Admin only)
router.get('/users', [authenticateToken, authorize(['admin'])], async (req, res) => {
  try {
    // Fetch users, excluding password field
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/admin/users/:userId/role
// @desc    Update a user's role (for admin)
// @access  Private (Admin only)
router.put('/users/:userId/role', [authenticateToken, authorize(['admin'])], async (req, res) => {
  const { role } = req.body;
  const { userId } = req.params;

  // Validate new role
  const allowedRoles = ['admin', 'staff', 'accountant'];
  if (!allowedRoles.includes(role)) {
    return res.status(400).json({ msg: 'Invalid role specified.' });
  }

  try {
    const userToUpdate = await User.findById(userId);

    if (!userToUpdate) {
      return res.status(404).json({ msg: 'User not found.' });
    }

    // Optional: Prevent admin from changing their own role if they are the only admin
    // This is a more complex check, for now, we allow admins to change any role including their own if needed.
    // if (userToUpdate.id === req.user.id && userToUpdate.role === 'admin') {
    //   const adminCount = await User.countDocuments({ role: 'admin' });
    //   if (adminCount <= 1) {
    //     return res.status(400).json({ msg: 'Cannot change the role of the last admin.' });
    //   }
    // }

    // Prevent an admin from removing their own admin role if they are the one making the request AND they are the last admin.
    // This is a simple check, more robust logic might be needed for multi-admin scenarios.
    if (req.user.id === userId && req.user.role === 'admin' && role !== 'admin') {
        const adminCount = await User.countDocuments({ role: 'admin' });
        if (adminCount === 1) {
            return res.status(400).json({ msg: 'As the only admin, you cannot change your own role.' });
        }
    }


    userToUpdate.role = role;
    await userToUpdate.save();

    // Return updated user, excluding password
    const updatedUser = await User.findById(userId).select('-password');
    res.json(updatedUser);

  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') { // Handle invalid userId format
        return res.status(404).json({ msg: 'User not found (invalid ID format).' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;
