const http = require('http');

const port = process.argv[2];

const server = http.createServer(function (req, res) {
  if (req.method !== 'POST') {
    res.end();
    return;
  }

  let body = '';

  req.on('data', function (chunk) {
    body += chunk;
  });

  req.on('end', function () {
    res.end(body.toUpperCase());
  });
});

server.listen(port);