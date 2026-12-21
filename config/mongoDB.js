const mongoose = require('mongoose');

// Connection with MongoDB
async function connectDB() {
    await mongoose.connect('mongodb://127.0.0.1:27017/backend_development');
    console.log('Connected to MongoDB');
}

module.exports = connectDB;