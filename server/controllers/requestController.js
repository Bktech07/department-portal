
const db = require("../config/db");
const crypto = require("crypto");

const {
    sendRequestConfirmation
} = require("../services/emailService");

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

        // Validate required fields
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

        const normalizedEmail = email.trim().toLowerCase();

        // Validate email and category
        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
            !/^\d+$/.test(String(category_id))
        ) {
            return res.status(400).json({
                message: "Invalid email or category"
            });
        }

        // Verify category exists
        const [categories] = await db.execute(
            "SELECT id FROM request_categories WHERE id = ?",
            [category_id]
        );

        if (!categories.length) {
            return res.status(400).json({
                message: "Invalid request category"
            });
        }

        // Generate unique tracking reference
        const reference =
            "REQ-" +
            crypto.randomBytes(5).toString("hex").toUpperCase();

        // Save request to MySQL first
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
                normalizedEmail,
                description.trim()
            ]
        );

        // Email delivery must never invalidate a saved request
        let emailSent = false;

        try {
            const emailResult = await sendRequestConfirmation({
                studentName: student_name.trim(),
                studentEmail: normalizedEmail,
                reference
            });

            emailSent = Boolean(emailResult);

            if (emailSent) {
                console.log(
                    `Confirmation email accepted for ${normalizedEmail}`
                );
            }

        } catch (emailError) {
            console.error(
                "Request email delivery failed:",
                emailError.message
            );
        }

        // Return successful submission
        return res.status(201).json({
            success: true,
            message: emailSent
                ? "Request submitted successfully. Tracking reference sent to your email."
                : "Request submitted successfully. Please save your tracking reference because email delivery was unsuccessful.",
            reference,
            emailSent
        });

    } catch (error) {
        console.error("Request submission error:", error);

        return res.status(500).json({
            success: false,
            message: "Request submission failed"
        });
    }
};


// Track request
exports.trackRequest = async (req, res) => {
    try {
        const { reference } = req.params;
        const { email } = req.query;

        if (!email?.trim()) {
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
            [reference.trim(), email.trim().toLowerCase()]
        );

        if (!rows.length) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        return res.json(rows[0]);

    } catch (error) {
        console.error("Tracking error:", error);

        return res.status(500).json({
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

        return res.json(rows);

    } catch (error) {
        console.error("Get requests error:", error);

        return res.status(500).json({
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

        return res.json({
            message: "Request status updated"
        });

    } catch (error) {
        console.error("Update request error:", error);

        return res.status(500).json({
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

        return res.json({
            message: "Request deleted"
        });

    } catch (error) {
        console.error("Delete request error:", error);

        return res.status(500).json({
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

        return res.json(rows);

    } catch (error) {
        console.error("Get categories error:", error);

        return res.status(500).json({
            message: "Could not retrieve categories"
        });
    }
};
