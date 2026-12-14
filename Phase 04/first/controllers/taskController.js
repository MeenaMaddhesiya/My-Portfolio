const path = require('path');
const { readJson, writeJson } = require('../utils/fileHelper');

const TASKS_FILE = path.join(__dirname, '..', 'tasks.json');

const getTasks = (req, res) => {
    res.json(readJson(TASKS_FILE));
};

const addTask = (req, res) => {
    const { title, completed = false } = req.body || {};
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const tasks = readJson(TASKS_FILE);
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
        title,
        completed: Boolean(completed),
    };
    tasks.push(newTask);
    writeJson(TASKS_FILE, tasks);
    res.status(201).json(newTask);
};

const updateTask = (req, res) => {
    const tasks = readJson(TASKS_FILE);
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return res.status(404).json({ message: 'Task not found' });

    tasks[index] = { ...tasks[index], ...req.body, id };
    writeJson(TASKS_FILE, tasks);
    res.json(tasks[index]);
};

const deleteTask = (req, res) => {
    const tasks = readJson(TASKS_FILE);
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return res.status(404).json({ message: 'Task not found' });

    const [deleted] = tasks.splice(index, 1);
    writeJson(TASKS_FILE, tasks);
    res.json({ message: 'Task deleted', task: deleted });
};

module.exports = {
    getTasks,
    addTask,
    updateTask,
    deleteTask,
};

