
const db = require("../config/db");

// Get all announcements (public)
exports.getAnnouncements = async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT
                a.id,
                a.title,
                a.content,
                a.created_at,
                COALESCE(u.name, old_admin.name, 'Department Administration') AS author
            FROM announcements a
            LEFT JOIN users u
                ON a.created_by_user_id = u.id
            LEFT JOIN admins old_admin
                ON a.admin_id = old_admin.id
            ORDER BY a.created_at DESC
        `);

        return res.json(rows);

    } catch (error) {
        console.error("Get announcements error:", error);

        return res.status(500).json({
            message: "Could not retrieve announcements"
        });
    }
};


// Create announcement
exports.createAnnouncement = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title?.trim() || !content?.trim()) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const [result] = await db.execute(
            `INSERT INTO announcements
             (admin_id, created_by_user_id, title, content)
             VALUES (NULL, ?, ?, ?)`,
            [
                req.user.id,
                title.trim(),
                content.trim()
            ]
        );

        return res.status(201).json({
            message: "Announcement published",
            id: result.insertId
        });

    } catch (error) {
        console.error("Create announcement error:", error);

        return res.status(500).json({
            message: "Failed to publish announcement"
        });
    }
};


// Update announcement
exports.updateAnnouncement = async (req, res) => {
    try {
        const { title, content } = req.body;
        const id = Number(req.params.id);

        if (!title?.trim() || !content?.trim()) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid announcement ID"
            });
        }

        const [result] = await db.execute(
            `UPDATE announcements
             SET title = ?, content = ?
             WHERE id = ?`,
            [title.trim(), content.trim(), id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        return res.json({
            message: "Announcement updated"
        });

    } catch (error) {
        console.error("Update announcement error:", error);

        return res.status(500).json({
            message: "Update failed"
        });
    }
};


// Delete announcement
exports.deleteAnnouncement = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid announcement ID"
            });
        }

        const [result] = await db.execute(
            "DELETE FROM announcements WHERE id = ?",
            [id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        return res.json({
            message: "Announcement deleted"
        });

    } catch (error) {
        console.error("Delete announcement error:", error);

        return res.status(500).json({
            message: "Delete failed"
        });
    }
};
