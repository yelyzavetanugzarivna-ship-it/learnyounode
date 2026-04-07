const fs = require('fs');

const filePath = process.argv[2];

fs.readFile(filePath, 'utf8', function (err, data) {
  if (err) {
    return console.log(err);
  }

  const lines = data.split('\n');

  console.log(lines.length - 1);
});