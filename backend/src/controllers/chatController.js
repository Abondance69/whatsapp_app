const Chat = require('../models/Chat');

// 🟢 Créer un nouveau chat (1-to-1 ou group)
exports.createChat = async (req, res) => {
  const { users, isGroup, name, avatar } = req.body;

  try {
    if (!users || users.length < 2) {
      return res.status(400).json({ msg: 'A chat requires at least two users' });
    }

    const chat = await Chat.create({
      users,
      isGroup: isGroup || false,
      name: isGroup ? name : null,
      avatar: isGroup ? avatar : null,
    });

    res.status(201).json(chat);
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};

// 🟢 Récupérer tous les chats d’un utilisateur
exports.getUserChats = async (req, res) => {
  try {
    const userId = req.user.userId;

    const chats = await Chat.find({ users: userId })
      .populate('users', 'name email avatar online')
      .populate('lastMessage')
      .sort({ updatedAt: -1 });

    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};

// 🟢 Récupérer un chat spécifique
exports.getChatById = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.chatId)
      .populate('users', 'name email avatar online')
      .populate('lastMessage');

    if (!chat) return res.status(404).json({ msg: 'Chat not found' });

    res.status(200).json(chat);
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};
