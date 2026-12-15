const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const app = express();

const allowedOrigins = (
  process.env.CLIENT_URL || "http://localhost:5173"
).split(",").map(origin => origin.trim());

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  }
}));

app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
    res.json({
        message: "University Department Portal API"
    });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/lecturers", require("./routes/lecturerRoutes"));

app.use("/api/lecturer", require("./routes/lecturerPortalRoutes"));

app.use("/api/student", require("./routes/studentRoutes"));

app.use("/api/announcements", require("./routes/announcementRoutes"));

app.use("/api/requests", require("./routes/requestRoutes"));

app.get("/health", (req, res) => {
   res.status(200).json({
    status: "OK",
    message: "Department Portal API is running"
});
});
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON payload"
        });
    }

    console.error(err);
    res.status(500).json({
        message: "Internal server error"
    });
});

const PORT = process.env.PORT || 5000;

async function start() {
    try {
        await db.query("SELECT 1");

        app.listen(PORT, "0.0.0.0", () => {
            console.log("MySQL connected");
            console.log(`API running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error.code, error.message);
        process.exit(1);
    }
}

start();