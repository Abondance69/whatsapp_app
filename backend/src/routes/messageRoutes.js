const express = require('express');
const { sendMessage, getMessages } = require('../controllers/messageController');
const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload');

const router = express.Router();

router.post("/send", authMiddleware(), upload.single("file"), sendMessage);
router.get("/:chatId", authMiddleware(), getMessages);

module.exports = router;
