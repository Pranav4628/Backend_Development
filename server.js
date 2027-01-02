require('dotenv').config();
const express = require("express");
const app = express();
const morgan = require("morgan");
const productRoute = require("./routes/productRoute");
const cartRoute = require("./routes/cartRoute");
const wishlistRoute = require("./routes/wishlistRoute");
const helmet = require("helmet");
const connectDB = require("./config/mongoDB");
const userRoute = require("./routes/userRoute");
const {rateLimit} = require('express-rate-limit');
const compression = require('compression')
const {connectRedis} = require('./config/redis')


const limiter = rateLimit({
    windowMs : 1 * 60 * 1000, // 1 min
    limit : 25
});

// Middlewares
app.use(compression());
app.use(limiter);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('dev'));

app.use('/users', userRoute);
app.use('/product', productRoute);
app.use('/cart', cartRoute);
app.use('/wishlist', wishlistRoute);

app.listen(process.env.PORT, function() {
    console.log("Server started on Port 3000"); 
    connectDB();
    connectRedis();
});