const mongoose = require('mongoose');
const User = require('../models/userModel');
const Content = require('../models/userContentModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {client} = require('../config/redis');

/* CRUD OPERATION */

// 1. Create a User (User Registration)
const createUser = async function(req,res) {
    try {
        let {name,email,password,age,role} = req.body;
        const saltVal = await bcrypt.genSalt(5);
        const hashedPass = await bcrypt.hash(password,saltVal);

        let createdUser = await User.create({
            name,
            email,
            password : hashedPass,
            age,
            role
        });

        await client.del("allUsers");

        res.status(201).json({
            message : 'User created successfully',
            createdUser
        })
    } catch (error) {
        console.log(error);
    }

    // Here add logic that if user is already created it should show message that user already exists
}

// User login
const loginUser = async function(req,res) {
    try {
        let {email,password} = req.body;

        let userDetails = await User.findOne({email}); 

        if (!userDetails) {
            return res.status(404).json({
                message : 'Invalid Credentials'
            });
        }

        const comparePass = await bcrypt.compare(password, userDetails.password);

        if (!comparePass) {
            return res.status(401).json({
                message : 'Invalid Credentials'
            });
        }
        
        // If everything is correct generate token and display user details with token
        let payload = {
            _id : userDetails._id,
            email : userDetails.email,
            role : userDetails.role
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET); // Here 'verfiyUserlogin' is the secret key which is used to encryt or decrypt the payload

        res.status(200).json({
            message : 'User has been logged in Successfully',
            email,
            password : userDetails.password,
            token
        });

    } catch (error) {
        console.log(error);
    }
}

// Create a new 'Post' using Embedding Method
const createPost = async function(req,res) {
    try {
        let {_id} = req.user;
        let {title,description} = req.body;

        let userData = await User.findById(_id);

        userData.posts.push({
            title,
            description
        });

        await userData.save();

        await client.del("allUsers");

        res.json({
            message : 'Post has been created successfully',
            userData
        })
    } catch (error) {
        console.log(error);
    }
}

// Create a new 'Content' using Referencing Method
const createContent = async function(req,res) {
    try {
        let {id} = req.params;
        let {link, type, title} = req.body;

        const isValid = mongoose.isValidObjectId(id);

        if (!isValid) {
            return res.status(404).json({
                message : "User not Found",
            });
        }

        let createdContent = await Content.create({
            user : id,
            link,
            type,
            title
        });

        res.status(200).json({
            message : 'Content has been created successfully',
            createdContent
        })

    } catch (error) {
        console.log(error);
    }
}

// Get all 'Contents' using Referencing Method
const getAllContents = async function(req,res) {
    try {
        let {id} = req.params;

        let isValidId = mongoose.isValidObjectId(id);

        if (!isValidId) {
            return res.status(404).json({
                message : "User not Found"
            });
        }

        let allContents = await Content.find({user : id}).populate('user', 'name email').select('link title');

        // To get all details excluding password and type
        // let allContents = await Content.find({user : id}).populate('user', '-password').select('-type');

        res.status(200).json({
            message : 'Fetched all contents of particular User',
            content : allContents
        })
    } catch (error) {
        console.log(error);
    }
}

// 2. Get all Users
// This info can only be accessed by Admin
const getAllUsers = async function(req,res) {
    try {
        // 1. Pehele Redis me dhundo
        let cachedUsers = await client.get("allUsers");

        if (cachedUsers) {
            return res.status(200).json({
                isCached : true,
                message : 'All Users',
                users : JSON.parse(cachedUsers)
            });
        }

        // 2. Agar Redis me nhi hai to DB me dhundo
        let users = await User.find();

        // 3. Aur phir Redis me store kro
        await client.set("allUsers", JSON.stringify(users)); // client.set(key, value)

        res.status(200).json({
            isCached : false,
            message : 'All Users',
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

        await client.del("allUsers");

        res.status(200).json({
            message : 'User has been updated successfully',
            updatedUser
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

        await client.del("allUsers");

        res.status(200).json({
            message : 'User has been deleted successfully',
            deletedUser
        });
    } catch (error) {
        console.log(error);
    }

    // Here add logic that if user is already deleted it should show message that user does not exists
}

module.exports = {
    getAllContents,
    loginUser,
    createUser,
    createPost,
    createContent,
    getAllUsers,
    getUser,
    updateUser,
    deleteUser
}