let products = require("../utils/products");

const getAllProducts = function(req,res) {
    try {
        console.log(products);
        res.send(products);
    } catch (error) {
        console.log(error);
    }
}

const getProduct = function(req,res) {
    try {
        console.log(req.params);
        console.log(req.body);
        res.send(req.params);
    } catch (error) {
        console.log(error);
    }
}

const updateProduct =  function(req,res) {
    console.log("Update product details");
    res.send("Update products page");
}

const createProduct = function(req,res) {
    console.log("Create a new product");
    res.send("Create product page");
}

const deleteProduct = function(req,res) {
    console.log("Delete product");
    res.send("Delete product page");
}

module.exports = {
    getAllProducts,
    getProduct,
    updateProduct,
    createProduct,
    deleteProduct
}