const express = require("express");
const app = express();
const morgan = require("morgan");
const productRoute = require("./routes/productRoute");
const userRoute = require("./routes/userRoute");
const cartRoute = require("./routes/cartRoute");
const wishlistRoute = require("./routes/wishlistRoute");
const helmet = require("helmet");
const mongoose = require("mongoose");

// Connection with MongoDB
async function connectDB() {
   await mongoose.connect('mongodb://127.0.0.1:27017/backend_development')
    console.log('Connected to MongoDB');
}

// Middlewares
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('dev'));

app.use('/product', productRoute);
app.use('/user', userRoute);
app.use('/cart', cartRoute);
app.use('/wishlist', wishlistRoute);

// Defining the Schema
let userSchema = mongoose.Schema({
    name : String,
    email : String,
    password : String,
    age : Number
});

// Creating the Model
let User = mongoose.model('User', userSchema);


/* CRUD OPERATION */

// 1. Create a User
app.post('/user', async function(req,res) {
    let userData = req.body;
    let createdUser = await User.create(userData);

    res.json (
        {
            message : 'User created successfully',
            user : createdUser
        }
    );
})

// 2. Get all Users
app.get('/users', async function(req,res) {
    let allUsers = await User.find();

    res.json({
        message : 'Fetched all Users',
        allUsers
    });
})

// 3. Get a Particular User (using id)
app.get('/users/:id', async function(req,res) {
    let {id} = req.params;
    let user = await User.findById(id);

    res.json({
        message : 'Fetched the particular User',
        user
    });
});

app.listen(3000, function() {
    console.log("Server started on Port 3000"); 
    connectDB();
});