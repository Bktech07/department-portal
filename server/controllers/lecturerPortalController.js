
const db = require("../config/db");

// GET /api/lecturer/profile
exports.getProfile = async (req, res) => {
    try {
        const [rows] = await db.execute(
            `SELECT
                u.id,
                u.name,
                u.email,
                u.role,
                u.is_active,
                lp.staff_number,
                lp.department,
                lp.designation,
                u.created_at
             FROM users u
             INNER JOIN lecturer_profiles lp
                ON u.id = lp.user_id
             WHERE u.id = ?
               AND u.role = 'LECTURER'
               AND u.is_active = TRUE
             LIMIT 1`,
            [req.user.id]
        );

        if (!rows.length) {
            return res.status(404).json({
                message: "Lecturer profile not found"
            });
        }

        return res.json(rows[0]);

    } catch (error) {
        console.error("Lecturer profile error:", error);

        return res.status(500).json({
            message: "Could not retrieve lecturer profile"
        });
    }
};
