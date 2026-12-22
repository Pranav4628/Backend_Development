const express = require('express');
const userRoute = express.Router();
let {getAllUsers, getUser, createUser, createContent, updateUser, deleteUser, createPost} = require('../controllers/userController');

userRoute.get('/', getAllUsers);
userRoute.get('/:id', getUser);
userRoute.post('/', createUser);
userRoute.post('/post/:id', createPost);
userRoute.post('/content/:id', createContent);
userRoute.put('/:id', updateUser);
userRoute.delete('/:id', deleteUser);

module.exports = userRoute;