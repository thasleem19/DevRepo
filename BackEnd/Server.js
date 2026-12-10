
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");
const cookieParser = require('cookie-parser');
dotenv.config({
    path: path.join(__dirname, ".env")
});

const app = express();
app.use(cookieParser());
// Middleware
app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json());

// Routes
const taskroutes = require("./Routes/TaskRoute");
const registerrouter = require('./Routes/RegisterRouter')
app.use("/api/tasks", taskroutes);
app.use('/api/register',registerrouter)


// 404 middleware
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// Database connection
const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB...");

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

        app.listen(process.env.PORT , () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

connectDB();
