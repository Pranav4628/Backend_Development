const express = require("express");
const app = express();
const morgan = require("morgan");
const productRoute = require("./routes/productRoute");
const cartRoute = require("./routes/cartRoute");
const wishlistRoute = require("./routes/wishlistRoute");
const helmet = require("helmet");
const mongoose = require("mongoose");
const connectDB = require("./config/mongoDB");
const userRoute = require("./routes/userRoute");


// Middlewares
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('dev'));

app.use('/users', userRoute);
app.use('/product', productRoute);
app.use('/cart', cartRoute);
app.use('/wishlist', wishlistRoute);

app.listen(3000, function() {
    console.log("Server started on Port 3000"); 
    connectDB();
});