const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },

    username: {
        type: String,
        required: true,
        minlength: 4,
        maxlength: 100,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        match: /^\S+@\S+\.\S+$/,
    },

    address: {
        street: { type: String, required: true },
        suite: { type: String, required: true },
        city: {
            type: String,
            required: true,
            match: /^[A-Za-z\s]+$/,
        },
        zipcode: {
            type: String,
            required: true,
            match: /^\d{5}-\d{4}$/,
        },
    },

    phone: {
        type: String,
        required: true,
        // allow: 1-770-736-8031 OR 770-736-8031
        match: /^(\d-)?\d{3}-\d{3}-\d{4}$/,
    },

    website: {
        type: String,
        required: true,
        match: /^https?:\/\/.+/,
    },
});

module.exports = mongoose.model("User", userSchema);
