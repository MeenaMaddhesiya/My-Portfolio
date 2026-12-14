const fs = require('fs');

const readJson = (file) => {
    const content = fs.readFileSync(file, 'utf8').trim();
    return content ? JSON.parse(content) : [];
};

const writeJson = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');

module.exports = { readJson, writeJson };
