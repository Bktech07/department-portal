require("dotenv").config();

const bcrypt = require("bcryptjs");
const db = require("./config/db");

async function seedAdmin() {
    try {
        const email = "admin@department.com";

        const [existing] = await db.execute(
            "SELECT id FROM admins WHERE email = ?",
            [email]
        );

        if (existing.length) {
            console.log("Admin already exists");
            return;
        }

        const password = await bcrypt.hash(
            "AdminSecure@2026",
            12
        );

        await db.execute(
            `INSERT INTO admins (name, email, password)
             VALUES (?, ?, ?)`,
            ["Department Administrator", email, password]
        );

        console.log("Admin created successfully");

    } catch (error) {
        console.error(error);
    } finally {
        await db.end();
    }
}

seedAdmin();