const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const page = path.join(__dirname, 'index.html');

http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(page).pipe(res);
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
}).listen(port, () => console.log(`AbhayLabs is running on port ${port}`));
