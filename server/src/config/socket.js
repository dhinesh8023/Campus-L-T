const { Server } = require('socket.io');
const { verifyToken } = require('../utils/jwt');
const { clientOrigin } = require('./env');

let ioInstance = null;

function initSocket(httpServer) {
  ioInstance = new Server(httpServer, {
    cors: { origin: clientOrigin, credentials: true },
  });

  ioInstance.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Authentication required'));
    try {
      socket.user = verifyToken(token);
      return next();
    } catch {
      return next(new Error('Invalid token'));
    }
  });

  ioInstance.on('connection', (socket) => {
    socket.join(`user:${socket.user.id}`);
    if (socket.user.role === 'admin') {
      socket.join('role:admin');
    }
  });

  return ioInstance;
}

function emitToUser(userId, event, payload) {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit(event, payload);
  }
}

function emitToAdmins(event, payload) {
  if (ioInstance) {
    ioInstance.to('role:admin').emit(event, payload);
  }
}

module.exports = { initSocket, emitToUser, emitToAdmins };
