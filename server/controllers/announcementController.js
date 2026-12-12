const db = require("../config/db");

// Get announcements
exports.getAnnouncements = async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT announcements.*, admins.name AS author
            FROM announcements
            JOIN admins ON announcements.admin_id = admins.id
            ORDER BY announcements.created_at DESC
        `);

        res.json(rows);

    } catch (error) {
        res.status(500).json({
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
            (admin_id, title, content)
            VALUES (?, ?, ?)`,
            [req.admin.id, title.trim(), content.trim()]
        );

        res.status(201).json({
            message: "Announcement published",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to publish announcement"
        });
    }
};

// Update announcement
exports.updateAnnouncement = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title?.trim() || !content?.trim()) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const [result] = await db.execute(
            `UPDATE announcements
             SET title = ?, content = ?
             WHERE id = ?`,
            [title.trim(), content.trim(), req.params.id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        res.json({ message: "Announcement updated" });

    } catch (error) {
        res.status(500).json({
            message: "Update failed"
        });
    }
};

// Delete announcement
exports.deleteAnnouncement = async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM announcements WHERE id = ?",
            [req.params.id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        res.json({ message: "Announcement deleted" });

    } catch (error) {
        res.status(500).json({
            message: "Delete failed"
        });
    }
};