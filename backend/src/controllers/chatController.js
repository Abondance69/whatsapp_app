const Chat = require('../models/Chat');
const Message = require('../models/Message');
const User = require('../models/User');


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


exports.getAllChats = async (req, res) => {
  try {
    const currentUserId = req.user.userId;

    const users = await User.find({ _id: { $ne: currentUserId } })
      .select('firstname lastname email avatar online lastSeen');

    const chats = await Chat.find({ users: currentUserId })
      .populate('users', 'firstname lastname avatar email online')
      .populate({
        path: 'lastMessage',
        select: 'text type createdAt sender',
      })
      .lean();

    const chatMap = new Map();
    chats.forEach((chat) => {
      const otherUser = chat.users.find(
        (u) => u._id.toString() !== currentUserId
      );
      if (otherUser) chatMap.set(otherUser._id.toString(), chat);
    });

    const result = [];

    for (const user of users) {
      let chat = chatMap.get(user._id.toString());

      if (!chat) {
        chat = await Chat.create({
          users: [currentUserId, user._id],
          isGroup: false,
        });

        chatMap.set(user._id.toString(), chat);
      }

      const lastMessage = chat?.lastMessage?.text || null;
      const lastMessageDate = chat?.lastMessage?.createdAt || null;

      result.push({
        id: chat._id,
        userId: user._id,
        name: `${user.firstname} ${user.lastname}`,
        avatar: user.avatar,
        email: user.email,
        online: user.online,
        lastMessage,
        date: lastMessageDate,
      });
    }

    // 5️⃣ Trie par date de dernier message
    result.sort((a, b) => {
      if (!a.date && !b.date) return 0;
      if (!a.date) return 1;
      if (!b.date) return -1;
      return new Date(b.date) - new Date(a.date);
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};
exports.getOrCreateChat = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const { receiverId } = req.body;

    let chat = await Chat.findOne({
      users: { $all: [currentUserId, receiverId] },
      isGroup: false,
    })
      .populate('users', 'firstname lastname email avatar')
      .populate('lastMessage');

    if (!chat) {
      chat = await Chat.create({
        users: [currentUserId, receiverId],
      });

      chat = await chat.populate('users', 'firstname lastname email avatar');
    }

    res.status(200).json(chat);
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
