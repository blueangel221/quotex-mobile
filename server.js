const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.static('public'));

app.get('/', (req, res) => res.sendFile(__dirname + '/public/index.html'));

let signals = [];

setInterval(() => {
  const direction = Math.random() > 0.5 ? 'CALL' : 'PUT';
  const signal = {
    id: Date.now(),
    direction,
    confidence: (0.88 + Math.random() * 0.08).toFixed(2),
    price: (1.0850 + (Math.random() - 0.5) * 0.005).toFixed(5),
    entryTime: new Date(Date.now() + 60000).toLocaleTimeString('pt-BR'),
    amount: 10,
    duration: 60
  };
  signals.unshift(signal);
  io.emit('quotexSignal', signal);
}, 30000);

io.on('connection', (socket) => {
  socket.emit('signals', signals.slice(0, 10));
});

server.listen(3000, () => console.log('Quotex app rodando'));
