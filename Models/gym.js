const { default: mongoose } = require("mongoose");

const gymSchema = mongoose.Schema({

    userName: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    resetPasswordToken: {
        type: String
    },
    resetPasswordExpires: {
        type: Date
    }
}, { timestamp: true })

const model = mongoose.model("gym", gymSchema);
module.exports = model;