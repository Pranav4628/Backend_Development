const express = require("express");
const app = express();
const morgan = require("morgan");
const productRoute = require("./routes/productRoute");
const userRoute = require("./routes/userRoute");
const cartRoute = require("./routes/cartRoute");
const wishlistRoute = require("./routes/wishlistRoute");
const helmet = require("helmet");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('dev'));
app.use(helmet());

app.use('/product', productRoute);
app.use('/user', userRoute);
app.use('/cart', cartRoute);
app.use('/wishlist', wishlistRoute);

app.listen(3000, function() {
    console.log("Server started on Port 3000"); 
});