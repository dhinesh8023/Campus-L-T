const http = require('http');
const app = require('./app');
const { port } = require('./config/env');
const { initSocket } = require('./config/socket');

const server = http.createServer(app);
initSocket(server);

server.listen(port, () => {
  console.log(`Campus Lost & Found 2.0 API + Socket.IO running on http://localhost:${port}`);
});
