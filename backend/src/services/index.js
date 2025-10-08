const jwt = require('jsonwebtoken');

// Generate JWT and store in HTTP-only cookie
const generateToken = (res, user) => {
  const token = jwt.sign(
    { userId: user._id, email: user.email },
    process.env.JWT_SECRET_KEY,
    { expiresIn: '12h' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 12 * 60 * 60 * 1000,
  });

  return token;
};

module.exports = { generateToken };