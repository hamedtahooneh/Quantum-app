// liana/backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

// Middleware to authenticate JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Expects "Bearer TOKEN"

  if (token == null) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ msg: 'Token is not valid' });
    }
    // The decoded payload is expected to have a 'user' object
    // as defined in auth.js: payload = { user: { id, username, role } }
    if (!decoded || !decoded.user) {
        return res.status(403).json({ msg: 'Token payload is invalid' });
    }
    req.user = decoded.user; // Attach user object { id, username, role } to request
    next();
  });
};

// Middleware to authorize based on roles
// allowedRoles should be an array of strings, e.g., ['admin', 'staff']
const authorize = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      // This case should ideally be caught by authenticateToken first
      return res.status(401).json({ msg: 'User not authenticated or role missing' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ msg: 'Forbidden: You do not have the required role' });
    }
    next(); // User has one of the allowed roles
  };
};

module.exports = {
  authenticateToken,
  authorize,
};
