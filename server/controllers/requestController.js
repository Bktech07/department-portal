const db = require("../config/db");
const crypto = require("crypto");

// Submit student request
exports.createRequest = async (req, res) => {
    try {
        const {
            category_id,
            student_name,
            registration_number,
            email,
            description
        } = req.body;

        if (
            !category_id ||
            !student_name?.trim() ||
            !registration_number?.trim() ||
            !email?.trim() ||
            !description?.trim()
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            !/^\d+$/.test(String(category_id))
        ) {
            return res.status(400).json({
                message: "Invalid email or category"
            });
        }

        const [categories] = await db.execute(
            "SELECT id FROM request_categories WHERE id = ?",
            [category_id]
        );

        if (!categories.length) {
            return res.status(400).json({
                message: "Invalid request category"
            });
        }

        const reference = "REQ-" +
            crypto.randomBytes(5).toString("hex").toUpperCase();

        await db.execute(
            `INSERT INTO service_requests
            (reference_code, category_id, student_name,
            registration_number, email, description)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                reference,
                category_id,
                student_name.trim(),
                registration_number.trim(),
                email.trim(),
                description.trim()
            ]
        );

        res.status(201).json({
            message: "Request submitted successfully",
            reference
        });

    } catch (error) {
        res.status(500).json({
            message: "Request submission failed"
        });
    }
};

// Track request
exports.trackRequest = async (req, res) => {
    try {
        const { reference } = req.params;
        const { email } = req.query;

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const [rows] = await db.execute(
            `SELECT r.reference_code, r.student_name,
            r.description, r.status, r.created_at,
            c.category_name
            FROM service_requests r
            JOIN request_categories c ON r.category_id = c.id
            WHERE r.reference_code = ? AND r.email = ?`,
            [reference, email]
        );

        if (!rows.length) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        res.json(rows[0]);

    } catch (error) {
        res.status(500).json({
            message: "Tracking failed"
        });
    }
};

// Admin: view all requests
exports.getRequests = async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT r.*, c.category_name
            FROM service_requests r
            JOIN request_categories c ON r.category_id = c.id
            ORDER BY r.created_at DESC
        `);

        res.json(rows);

    } catch (error) {
        res.status(500).json({
            message: "Could not retrieve requests"
        });
    }
};

// Admin: update request status
exports.updateRequest = async (req, res) => {
    try {
        const { status } = req.body;

        const allowed = [
            "PENDING",
            "IN_PROGRESS",
            "RESOLVED"
        ];

        if (!allowed.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const [result] = await db.execute(
            "UPDATE service_requests SET status = ? WHERE id = ?",
            [status, req.params.id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        res.json({ message: "Request status updated" });

    } catch (error) {
        res.status(500).json({
            message: "Status update failed"
        });
    }
};

// Admin: delete request
exports.deleteRequest = async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM service_requests WHERE id = ?",
            [req.params.id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        res.json({ message: "Request deleted" });

    } catch (error) {
        res.status(500).json({
            message: "Delete failed"
        });
    }
};

// Public: get categories
exports.getCategories = async (req, res) => {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM request_categories ORDER BY category_name"
        );

        res.json(rows);

    } catch (error) {
        res.status(500).json({
            message: "Could not retrieve categories"
        });
    }
};