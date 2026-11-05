let users = require("../utils/users");

const getAllUsers = function(req, res) {
    try {
        console.log(users);
        res.send(users);
    } catch (error) {
        console.log(error);
    }
}
const getUser = function(req, res) {
    try {
        console.log(req.params);
        res.send(req.params);
    } catch (error) {
        console.log(error);
    }
}
const updateUser = function(req, res) {
    try {
        console.log("Update User");
        res.send("Update user page");        
    } catch (error) {
        console.log(error);
    }
}
const createUser = function(req, res) {
    try {
        console.log("Update user");
        res.send("Create User page");
    } catch (error) {
        console.log(error);
    }
}
const deleteUser = function(req, res) {
    try {
        console.log("Delete user");
        res.send("Delete user page")
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    getAllUsers,
    getUser,
    updateUser,
    createUser,
    deleteUser
}