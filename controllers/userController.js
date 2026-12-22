const User = require('../models/userModel');

/* CRUD OPERATION */

// 1. Create a User
const createUser = async function(req,res) {
    try {
        let userData = req.body;
        let createdUser = await User.create(userData);

        res.status(200).json({
            message : 'User created successfully',
            user : createdUser
        })
    } catch (error) {
        console.log(error);
    }

    // Here add logic that if user is already created it should show message that user already exists
}

// Create a new 'Post' using Embedding Method
const createPost = async function(req,res) {
    try {
        let {id} = req.params;
        let {title,description} = req.body;

        let userData = await User.findById(id);

        userData.posts.push({
            title,
            description
        });

        await userData.save();

        res.json({
            message : 'Post has been created successfully',
            userData
        })
    } catch (error) {
        console.log(error);
    }
}

// 2. Get all Users
const getAllUsers = async function(req,res) {
    try {
        let users = await User.find();

        res.status(200).json({
            message : 'Fetched All User',
            users
        });
    } catch (error) {
        console.log(error);
    }
} 

// 3. Get a Particular User (by Id)
const getUser = async function(req,res) {
    try {
        let {id} = req.params;
        let userDetails = await User.findById(id);

        res.status(200).json({
            message : 'Fetched the particular User',
            userDetails
        });
    } catch (error) {
        console.log(error);
    }
}

// 4. Update a User
const updateUser = async function(req,res) {
    try {
        let {id} = req.params;
        let updatedDetails = req.body;

        let updatedUser = await User.findByIdAndUpdate(id, updatedDetails, {new : true});

        res.status(200).json({
            message : 'User has been updated successfully',
            updatedDetails
        });
    } catch (error) {
        console.log(error);
    }
}

// 5. Delete a User
const deleteUser = async function (req,res) {
    try {
        let {id} = req.params;
        let deletedUser = await User.findByIdAndDelete(id);

        res.status(200).json({
            message : 'User has been deleted successfully',
            deleteUser
        });
    } catch (error) {
        console.log(error);
    }

    // Here add logic that if user is already deleted it should show message that user does not exists
}

module.exports = {
    createUser,
    createPost,
    getAllUsers,
    getUser,
    updateUser,
    deleteUser
}