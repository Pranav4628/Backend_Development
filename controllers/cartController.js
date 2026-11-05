const carts = require("../utils/carts");

const getAllCarts = function(req, res) {
    try {
        console.log(carts);
        res.send(carts);
    } catch (error) {
        console.log(error);
    }
}
const getCart = function(req, res) {
    try {
        console.log(req.params);
        res.send(req.params);
    } catch (error) {
        console.log(error);
    }
}
const updateCart = function(req, res) {
    try {
        console.log("Update cart");
        res.send("Update cart page");
    } catch (error) {
        console.log(error);
    }
}
const createCart = function(req, res) {
    try {
        console.log("Create cart");
        res.send("Create cart page");
    } catch (error) {
        console.log(error);
    }
}
const deleteCart = function(req, res) {
    try {
        console.log("Delete cart");
        res.send("Delete cart page");
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    getAllCarts,
    getCart,
    updateCart,
    createCart,
    deleteCart
}