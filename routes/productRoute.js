const express = require("express");
const productRoute = express.Router();
let {getAllProducts, getProduct, updateProduct, createProduct, deleteProduct} = require("../controllers/productController");

productRoute.get("/", getAllProducts);
productRoute.get("/:id", getProduct);
productRoute.put("/update/:id", updateProduct);
productRoute.post("/create/:id", createProduct);
productRoute.delete("/delete/:id", deleteProduct);

module.exports = productRoute;