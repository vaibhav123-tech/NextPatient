const mongoose = require("mongoose");
const patient = new mongoose.Schema({
    name:{
        type: String,
        required:true,
    },
    age:{
        type: Number,
        required:true,
    },
    gender:{
        type:String,
        enum: ["Male", "Female", "Other"],
        required:true,
    },
    medicalHistory: {
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password:{
        type:String,
        required:true,
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = mongoose.model("Patient", patient);