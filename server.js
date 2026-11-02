const express = require("express");
const app = express();
const morgan = require("morgan");
let products = require("./utils/products");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('dev'));

// Get all products
app.get('/products', function(req,res) {
    console.log(products);
    res.send(products);
});

// Get specfic product
app.get('/product/:id', function(req,res) {
    console.log(req.params);
    console.log(req.body);
    res.send(req.body);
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