const express = require('express');
const { getAllUsers, getUserById } = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getAllUsers); 
router.get('/:userId', authMiddleware, getUserById);

module.exports = router;
