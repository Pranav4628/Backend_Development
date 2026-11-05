let wishlists = require("../utils/wishlists");

const getAllWishlist = function(req, res) {
    try {
        console.log(wishlists);
        res.send(wishlists);
    } catch (error) {
        console.log(error);
    }
}
const getWishlist = function(req, res) {
    try {
        console.log(req.params);
        res.send(req.params);
    } catch (error) {
        console.log(error);
    }
}
const updateWishlist = function(req, res) {
    try {
        console.log("Update wishlist");
        res.send("Update wishlist page");
    } catch (error) {
        console.log(error);
    }
}
const createWishlist = function(req, res) {
    try {
        console.log("Create wishlist");
        res.send("Create wishlist page");
    } catch (error) {
        console.log(error);
    }
}
const deleteWishlist = function(req, res) {
    try {
        console.log("Delete wishlist");
        res.send("Delete wishlist page");
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    getAllWishlist,
    getWishlist,
    updateWishlist,
    createWishlist,
    deleteWishlist
}