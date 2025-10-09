const Message = require("../models/Message");
const Chat = require("../models/Chat");
const s3 = require("../config/r2");
const { PutObjectCommand } = require("@aws-sdk/client-s3");
const { slugifyFileName } = require("../utils");
require("dotenv").config();

// 📤 Envoyer un message
exports.sendMessage = async (req, res) => {
  try {
    console.log(req.body);
    
    const userId = req.user.userId;
    const { chatId, text } = req.body;

    if (!chatId) return res.status(400).json({ msg: "chatId requis" });
    if (!text && !req.file)
      return res.status(400).json({ msg: "Message vide" });

    let fileUrl = null;
    let fileType = null;

    if (req.file) {
      // Si tu veux stocker dans Cloudflare / S3, c’est ici
      fileUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
      if (req.file.mimetype.startsWith("image")) fileType = "image";
      else if (req.file.mimetype.startsWith("video")) fileType = "video";
      else if (req.file.mimetype.startsWith("audio")) fileType = "audio";
      else fileType = "file";
    }

    const message = await Message.create({
      chat: chatId,
      sender: userId,
      text: text || "",
      fileUrl,
      fileType,
    });

    await Chat.findByIdAndUpdate(chatId, { lastMessage: message._id });

    const populatedMessage = await message.populate("sender", "firstname lastname avatar");

    res.status(201).json({
      msg: "Message envoyé avec succès",
      message: {
        _id: populatedMessage._id,
        chat: populatedMessage.chat,
        text: populatedMessage.text,
        fileUrl: populatedMessage.fileUrl,
        fileType: populatedMessage.fileType,
        createdAt: populatedMessage.createdAt,
        sender: {
          id: populatedMessage.sender._id,
          firstname: populatedMessage.sender.firstname,
          lastname: populatedMessage.sender.lastname,
          avatar: populatedMessage.sender.avatar,
        },
        isAuthor: true,
        isReceived: false,
      },
    });
  } catch (error) {
    console.error("Erreur d’envoi :", error);
    res.status(500).json({ msg: `Erreur serveur : ${error.message}` });
  }
};

// 📥 Récupérer les messages d’un chat
exports.getMessages = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user.userId;

    // 🧩 Récupérer le chat avec les utilisateurs (on ajoute online + lastSeen)
    const chat = await Chat.findById(chatId).populate(
      "users",
      "firstname lastname email avatar online lastSeen"
    );

    if (!chat) return res.status(404).json({ msg: "Chat introuvable" });

    // 🧠 Identifier l’autre utilisateur (le destinataire)
    const recipient = chat.users.find(
      (u) => u._id.toString() !== userId.toString()
    );

    // 📨 Récupérer les messages du chat
    const messages = await Message.find({ chat: chatId })
      .populate("sender", "firstname lastname email avatar")
      .sort({ createdAt: 1 });

    // 🧱 Formater les messages
    const formatted = messages.map((msg) => ({
      _id: msg._id,
      chat: msg.chat,
      text: msg.text,
      fileUrl: msg.fileUrl || null,
      fileType: msg.fileType || null,
      createdAt: msg.createdAt,
      sender: {
        id: msg.sender._id,
        firstname: msg.sender.firstname,
        lastname: msg.sender.lastname,
        avatar: msg.sender.avatar,
      },
      isAuthor: msg.sender._id.toString() === userId.toString(),
      isReceived: msg.sender._id.toString() !== userId.toString(),
    }));

    // ✅ Réponse complète avec infos du destinataire
    res.status(200).json({
      chatId,
      recipient: recipient
        ? {
            id: recipient._id,
            firstname: recipient.firstname,
            lastname: recipient.lastname,
            avatar: recipient.avatar,
            email: recipient.email,
            online: recipient.online,
            lastSeen: recipient.lastSeen,
          }
        : null,
      count: formatted.length,
      messages: formatted,
    });
  } catch (error) {
    res.status(500).json({ msg: `Erreur serveur: ${error.message}` });
  }
};