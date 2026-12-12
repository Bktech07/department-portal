const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
    res.json({
        message: "University Department Portal API"
    });
});

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/announcements",
    require("./routes/announcementRoutes"));

app.use("/api/requests",
    require("./routes/requestRoutes"));

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: "Internal server error"
    });
});

async function start() {
    try {
        await db.query("SELECT 1");

        app.listen(process.env.PORT || 5000, () => {
            console.log("MySQL connected");
            console.log("API running on port 5000");
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
}

start();