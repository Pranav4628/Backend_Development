const express = require("express");
const app = express();
const morgan = require("morgan");
const productRoute = require("./routes/productRoute");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('dev'));

app.use('/product', productRoute);

app.listen(3000, function() {
    console.log("Server started on Port 3000"); 
});