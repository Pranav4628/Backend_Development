const mongoose = require('mongoose');

// Defining the Schema 
const userSchema = mongoose.Schema({
    name : {
        type : String,
        required : true,
    },

    email : {
        type : String,
        required : true,
        unique : true
    },

    password : {
        type : String,
        required : true
    },

    age : {
        type : Number
    },

    // 1. Embedding Relationship Method
    posts : [
        {
            title : String,
            description : String
        }
    ]
});

// Creating the Model
const User = mongoose.model('User', userSchema);

module.exports = User;