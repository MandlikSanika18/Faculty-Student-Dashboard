const Message = require('./models/Message');
const Notification = require('./models/Notification');

const setupSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('joinRoom', (userId) => {
      socket.join(userId);
    });

    // Real-time message handling
    socket.on('sendMessage', async (data) => {
      const { senderId, receiverId, content, attachment } = data;

      const message = await Message.create({
        sender: senderId,
        receiver: receiverId,
        content,
        attachment
      });

      io.to(receiverId).emit('newMessage', message);
    });

    // Notification handling
    socket.on('notify', async (data) => {
      const { recipientId, type, message } = data;
      const notification = await Notification.create({
        recipient: recipientId,
        type,
        message
      });
      io.to(recipientId).emit('newNotification', notification);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = setupSocket;
