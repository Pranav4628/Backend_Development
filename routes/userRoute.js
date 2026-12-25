const express = require('express');
const userRoute = express.Router();
let {getAllUsers, getUser, getAllContents, createUser, createContent, updateUser, deleteUser, createPost, loginUser} = require('../controllers/userController');
const auth = require('../middlewares/authMiddleware');

userRoute.get('/', getAllUsers);
userRoute.get('/:id', getUser);
userRoute.get('/content/:id', getAllContents);
userRoute.post('/', createUser);
userRoute.post('/login', auth , loginUser);
userRoute.post('/post/:id', createPost);
userRoute.post('/content/:id', createContent);
userRoute.put('/:id', updateUser);
userRoute.delete('/:id', deleteUser);

module.exports = userRoute;