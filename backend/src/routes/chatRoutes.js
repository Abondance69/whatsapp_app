const express = require('express');
const { createChat, getAllChats, getChatById } = require('../controllers/chatController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware(), createChat);
router.get('/', authMiddleware(), getAllChats);
router.get('/:chatId', authMiddleware(), getChatById);

module.exports = router;
