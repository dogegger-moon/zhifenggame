const app = require('./app');
const http = require('http');
const socketIo = require('socket.io');
const { initializeDatabase } = require('./models/database');
const gameController = require('./controllers/gameController');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// 初始化数据库
initializeDatabase();

// Socket.IO 连接处理
io.on('connection', (socket) => {
  console.log('用户连接:', socket.id);

  // 加入游戏房间
  socket.on('join-game', (gameId) => {
    socket.join(`game-${gameId}`);
    console.log(`用户 ${socket.id} 加入游戏 ${gameId}`);
  });

  // 离开游戏房间
  socket.on('leave-game', (gameId) => {
    socket.leave(`game-${gameId}`);
    console.log(`用户 ${socket.id} 离开游戏 ${gameId}`);
  });

  // 处理游戏点击
  socket.on('cell-click', async (data) => {
    try {
      const result = await gameController.handleCellClick(data);
      io.to(`game-${data.gameId}`).emit('game-update', result);
    } catch (error) {
      socket.emit('game-error', { message: error.message });
    }
  });

  // 处理添加点击次数
  socket.on('add-clicks', async (data) => {
    try {
      const result = await gameController.addClicks(data);
      io.to(`game-${data.gameId}`).emit('clicks-updated', result);
    } catch (error) {
      socket.emit('game-error', { message: error.message });
    }
  });

  socket.on('disconnect', () => {
    console.log('用户断开连接:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});