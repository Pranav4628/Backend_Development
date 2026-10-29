const express = require("express");
const app = express();

app.get('/products', function(req,res) {
    console.log("Got product details");
    res.send("Get all products page");
});

app.put('/products/update/:id', function(req,res) {
    console.log("Update product details");
    res.send("Update products page");
});

app.post('/products/create/:id', function(req,res) {
    console.log("Create a new product");
    res.send("Create product page");
});

app.delete('/products/delete/:id', function(req,res) {
    console.log("Delete product");
    res.send("Delete product page");
});

app.listen(3000);