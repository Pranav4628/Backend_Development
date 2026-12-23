// This file is about the Referencing Relationship Type 
const mongoose = require('mongoose');

const contentSchema = mongoose.Schema({

    // This field is created to link two diff. collections
    user : {
        type : mongoose.Schema.Types.ObjectId, // This is the actual Id of the user
        ref : 'User'  // Use 'ref' to link different collections
    },

    link : {
        type : String,
        required : true
    },

    type : {
        type : String,
        required : true
    },

    title : {
        type : String,
        required : true
    }
});

const Content = mongoose.model('Content', contentSchema);

module.exports = Content;