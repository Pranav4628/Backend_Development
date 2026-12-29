const express = require('express');
const userRoute = express.Router();
let {getAllUsers, getUser, getAllContents, createUser, createContent, updateUser, deleteUser, createPost, loginUser} = require('../controllers/userController');
const {auth,checkRole} = require('../middlewares/authMiddleware');

userRoute.post('/', auth , checkRole('Admin') , getAllUsers); // Here GET request has been converted to POST because we have to send token to check user role
userRoute.get('/:id', getUser);
userRoute.get('/content/:id', getAllContents);
userRoute.post('/create', createUser);
userRoute.post('/login', loginUser);
userRoute.post('/post', auth , createPost);
userRoute.post('/content/:id', createContent);
userRoute.put('/:id', updateUser);
userRoute.delete('/:id', deleteUser);

module.exports = userRoute;