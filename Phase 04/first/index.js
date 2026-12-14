const express = require('express');
const logger = require('./middleware/logger');
const userRouter = require('./routes/users');
const tasksRouter = require('./routes/tasks');
const helmet = require('helmet');

const app = express();
const port = 3000;

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);


app.get('/', (req, res) => {
    res.send('Hello, World &Meena!');
});

app.use('/user', userRouter);
app.use('/tasks', tasksRouter);


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});





