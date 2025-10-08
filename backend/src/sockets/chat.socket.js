const Message = require('../models/Message');
const Chat = require('../models/Chat');

function registerChatHandlers(io, socket) {
  // 🔹 Rejoindre un salon
  socket.on('join_chat', (chatId) => {
    socket.join(chatId);
    console.log(`👥 User ${socket.id} joined chat ${chatId}`);
  });

  // 🔹 Envoyer un message
  socket.on('send_message', async (data) => {
    try {
      const newMessage = await Message.create({
        chat: data.chatId,
        sender: data.senderId,
        text: data.text,
        mediaUrl: data.mediaUrl || null,
        type: data.type || 'text',
      });

      // Mettre à jour le dernier message du chat
      await Chat.findByIdAndUpdate(data.chatId, {
        lastMessage: newMessage._id,
      });

      // Diffuser le message à tous les utilisateurs du chat
      io.to(data.chatId).emit('receive_message', newMessage);
      console.log(`💬 Message sent in chat ${data.chatId}`);
    } catch (err) {
      console.error('❌ Error sending message:', err.message);
    }
  });

  socket.on('disconnect', () => {
    console.log('🔴 User disconnected:', socket.id);
  });
}

module.exports = registerChatHandlers;
