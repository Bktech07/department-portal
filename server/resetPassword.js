
require("dotenv").config();

const bcrypt = require("bcryptjs");
const db = require("./config/db");

async function resetAdmin() {
    try {
        const email = "admin@department.com";

        const password = "AdminSecure@2026";

        const hashedPassword = await bcrypt.hash(password, 12);

        const [result] = await db.execute(
            `UPDATE admins
             SET password = ?
             WHERE email = ?`,
            [hashedPassword, email]
        );

        if (result.affectedRows === 0) {
            console.log("Admin account not found.");
            return;
        }

        console.log("Admin password reset successfully.");

    } catch (error) {
        console.error("Password reset failed:", error);
    } finally {
        await db.end();
    }
}

resetAdmin();
