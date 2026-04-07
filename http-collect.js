const http = require('http');

const url = process.argv[2];

let allData = '';

http.get(url, function (response) {
  response.setEncoding('utf8');

  response.on('data', function (chunk) {
    allData += chunk;
  });

  response.on('end', function () {
    console.log(allData.length);
    console.log(allData);
  });
});