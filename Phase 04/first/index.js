const express = require('express');
const multer = require('multer');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello, World, Meena!');
});

app.get('/users', (req, res) => {
    const data = require('./data.json');
    res.json(data);
});

app.get('/usernames', (req, res) => {
    const data = require('./data.json');
    console.log('Adding new user:', newUser);
    const usernames = data.map(user => user.name);
    res.json(usernames);
});

app.post('/add-user', express.json(), multer().none(), (req, res) => {
    const newUser = req.body;
    const data = require('./data.json');
    data.push(newUser);
    const fs = require('fs');
    fs.writeFileSync('./data.json', JSON.stringify(data, null, 2));
    res.status(201).json(newUser);
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});





