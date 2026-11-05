const express = require("express");
const cartRoute = express.Router();
const {getAllCarts, getCart, updateCart, createCart, deleteCart} = require("../controllers/cartController");

cartRoute.get("/", getAllCarts);
cartRoute.get("/:id", getCart);
cartRoute.put("/update/:id", updateCart);
cartRoute.post("/create/:id", createCart);
cartRoute.delete("/delete/:id", deleteCart);

module.exports = cartRoute;
