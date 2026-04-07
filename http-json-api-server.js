const http = require('http');
const url = require('url');

const port = process.argv[2];

const server = http.createServer(function (req, res) {
  const parsedUrl = new URL(req.url, 'http://localhost');

  const pathname = parsedUrl.pathname;
  const iso = parsedUrl.searchParams.get('iso');
  const date = new Date(iso);

  res.writeHead(200, { 'Content-Type': 'application/json' });

  let result = {};

  if (pathname === '/api/parsetime') {
    result = {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds()
    };
  }

  if (pathname === '/api/unixtime') {
    result = {
      unixtime: date.getTime()
    };
  }

  res.end(JSON.stringify(result));
});

server.listen(port);