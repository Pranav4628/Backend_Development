const mongoose = require('mongoose');

// Connection with MongoDB
async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('Connected to MongoDB');
}

module.exports = connectDB;