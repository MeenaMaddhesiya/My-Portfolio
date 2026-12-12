const os = require('os');
const path = require('path');
const fs = require('fs');

console.log('Operating System:', os.type());
console.log('Platform:', os.platform());
console.log('Architecture:', os.arch());
console.log('Home Directory:', os.homedir());
console.log('Total Memory in GB:', (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2));
console.log('Free Memory in GB:', (os.freemem() / (1024 * 1024 * 1024)).toFixed(2));
console.log('Current Working Directory:', path.resolve('.'));

const filePath = path.join(os.homedir(), 'example.txt');
fs.writeFile(filePath, 'Hello, World, Meena!', (err) => {
    if (err) {
        console.error('Error writing file:', err);
    } else {
        console.log('File written successfully at', filePath);
    }
});

const readFilePath = path.join(os.homedir(), 'example.txt');
fs.readFile(readFilePath, 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
    } else {
        console.log('File contents:', data);
    }
});
