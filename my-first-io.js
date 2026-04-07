const fs = require('fs');

const filePath = process.argv[2];

const buffer = fs.readFileSync(filePath);

const text = buffer.toString();

const lines = text.split('\n');

console.log(lines.length - 1);