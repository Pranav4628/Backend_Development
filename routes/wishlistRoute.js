const express = require("express");
const wishlistRoute = express.Router();
const {getAllWishlist, getWishlist, updateWishlist, createWishlist, deleteWishlist} = require("../controllers/wishlistController");

wishlistRoute.get("/", getAllWishlist);
wishlistRoute.get("/:id", getWishlist);
wishlistRoute.put("/update/:id", updateWishlist);
wishlistRoute.post("/create/:id", createWishlist);
wishlistRoute.delete("/delete/:id", deleteWishlist);

module.exports = wishlistRoute;