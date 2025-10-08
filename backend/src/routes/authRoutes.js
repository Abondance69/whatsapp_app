const express = require('express');
const { register, verifyEmail, login, logout, getProfile } = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload');

const router = express.Router();

router.post('/register', upload.single('avatar'), register);
router.post('/login', login);
router.post('/logout', authMiddleware(), logout);
router.get('/me', authMiddleware(), getProfile);

module.exports = router;
