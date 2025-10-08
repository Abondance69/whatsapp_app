const jwt = require('jsonwebtoken');
require('dotenv').config();

function authMiddleware() {
  return (req, res, next) => {
    try {
      const token = req.cookies?.token;

      if (!token) {
        return res.status(401).json({ msg: 'Access denied' });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
      req.user = decoded;
      next();
    } catch (error) {
      res.status(401).json({ msg: 'Token is invalid' });
    }
  };
}

module.exports = authMiddleware;
