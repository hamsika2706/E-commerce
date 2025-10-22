const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const productRoutes = require('./routes/products');
app.use('/products', productRoutes);

const server = http.createServer(app);
server.on('request', (req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
});

console.log('Server System Info:');
console.log('Platform:', os.platform());
console.log('Architecture:', os.arch());
console.log('CPU Cores:', os.cpus().length);
console.log('Hostname:', os.hostname());

server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}/products`);
});
