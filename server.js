require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");


const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8081;

// Connect to MongoDB Atlas
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));

// Test route
app.get("/", (req, res) => {
    res.send("Lab 04 - Mongoose Validation API running");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.post("/users", async (req, res) => {
    try {
        // If an array is sent, insert many
        if (Array.isArray(req.body)) {
            const inserted = await User.insertMany(req.body, { ordered: false });
            return res.status(201).json({ insertedCount: inserted.length, inserted });
        }

        // Otherwise insert one
        const user = new User(req.body);
        const savedUser = await user.save();
        return res.status(201).json(savedUser);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
});



app.post("/users/bulk", async (req, res) => {
    try {
        if (!Array.isArray(req.body)) {
            return res.status(400).json({ error: "Send an array of users" });
        }

        const inserted = await User.insertMany(req.body, { ordered: false });
        res.status(201).json({ insertedCount: inserted.length, inserted });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

