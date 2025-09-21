const io = require('socket.io')(4000, {
  cors: { origin: '*' },
});

io.on('connection', (socket) => {
  console.log('User connected');

  socket.on('message', (msg) => {
    io.emit('message', msg); // broadcast message to all clients
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});
