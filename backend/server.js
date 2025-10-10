const express = require('express');
const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const authRoutes = require('./src/routes/authRoutes');
const chatRoutes = require('./src/routes/chatRoutes');
const userRoutes = require('./src/routes/userRoutes');
const messageRoutes = require('./src/routes/messageRoutes');
const { Server: SocketIOServer } = require('socket.io');

const connectDB = require('./src/config/database');
const registerChatHandlers = require('./src/sockets/chat.socket');

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: { origin: '*' },
});

app.use(
  cors({
    origin: ['http://localhost:8081', 'http://192.168.1.25:8081'],
    credentials: true,
  })
);

app.use(helmet());
app.use(express.json());

app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/users', userRoutes);
app.use('/api/messages', messageRoutes);


app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'API running successfully' });
});

io.on('connection', (socket) => {
  console.log('🟢 User connected:', socket.id);

  registerChatHandlers(io, socket);

  socket.on('disconnect', () => {
    console.log('🔴 User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
