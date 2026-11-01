const express = require("express");
const app = express();
let products = require("./utils/products");

// Get all products
app.get('/products', function(req,res) {
    console.log(products);
    res.send(products);
});

// Get specfic product
app.get('/product/:id', function(req,res) {
    console.log(req.params);
    let {id} = req.params;
    res.send(id);
});

// Update product
app.put('/product/update/:id', function(req,res) {
    console.log("Update product details");
    res.send("Update products page");
});

// Create product
app.post('/product/create/:id', function(req,res) {
    console.log("Create a new product");
    res.send("Create product page");
});

// Delete product
app.delete('/product/delete/:id', function(req,res) {
    console.log("Delete product");
    res.send("Delete product page");
});

app.listen(3000, function() {
    console.log("Server started on Port 3000"); 
});