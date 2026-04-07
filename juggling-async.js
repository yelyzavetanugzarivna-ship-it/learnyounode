const http = require('http');

const urls = process.argv.slice(2);

let results = [];
let count = 0;

function getUrl(index) {
  http.get(urls[index], function (response) {
    response.setEncoding('utf8');

    let data = '';

    response.on('data', function (chunk) {
      data += chunk;
    });

    response.on('end', function () {
      results[index] = data;
      count++;

      if (count === 3) {
        console.log(results[0]);
        console.log(results[1]);
        console.log(results[2]);
      }
    });
  });
}

for (let i = 0; i < 3; i++) {
  getUrl(i);
}