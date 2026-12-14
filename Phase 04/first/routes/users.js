const express = require('express');
const {
    getUsers,
    getUserByName,
    getUsernames,
    addUser,
    updateUser,
    deleteUser,
} = require('../controllers/userController.js');

const router = express.Router();

router.get('/users', getUsers);
router.get('/users/:name', getUserByName);
router.get('/usernames', getUsernames);
router.post('/add-user', addUser);
router.put('/update-user/:name', updateUser);
router.delete('/delete-user/:name', deleteUser);

module.exports = router;
