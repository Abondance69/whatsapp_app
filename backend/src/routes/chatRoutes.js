const express = require('express');
const { createChat, getUserChats, getChatById } = require('../controllers/chatController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, createChat);
router.get('/', authMiddleware, getUserChats);
router.get('/:chatId', authMiddleware, getChatById);

module.exports = router;
