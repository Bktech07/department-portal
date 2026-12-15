
const db = require("../config/db");
const bcrypt = require("bcryptjs");

// GET /api/lecturers
// Retrieve all lecturer accounts
exports.getLecturers = async (req, res) => {
    try {
        const [lecturers] = await db.execute(`
            SELECT
                u.id,
                u.name,
                u.email,
                u.role,
                u.is_active,
                u.created_at,
                lp.staff_number,
                lp.department,
                lp.designation
            FROM users u
            INNER JOIN lecturer_profiles lp
                ON u.id = lp.user_id
            WHERE u.role IN ('LECTURER', 'ADMIN')
            ORDER BY u.created_at DESC
        `);

        return res.json(lecturers);

    } catch (error) {
        console.error("Get lecturers error:", error);

        return res.status(500).json({
            message: "Could not retrieve lecturers"
        });
    }
};


// POST /api/lecturers
// Create a lecturer account
exports.createLecturer = async (req, res) => {
    let connection;

    try {
        const {
            name,
            email,
            password,
            staff_number,
            department,
            designation
        } = req.body;

        if (
            !name?.trim() ||
            !email?.trim() ||
            !password ||
            !staff_number?.trim() ||
            !department?.trim() ||
            !designation?.trim()
        ) {
            return res.status(400).json({
                message: "All lecturer fields are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        if (
            name.trim().length > 150 ||
            normalizedEmail.length > 150 ||
            staff_number.trim().length > 50 ||
            department.trim().length > 150 ||
            designation.trim().length > 100
        ) {
            return res.status(400).json({
                message: "One or more fields exceed the allowed length"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [result] = await connection.execute(
            `INSERT INTO users
                (name, email, password, role, is_active)
             VALUES (?, ?, ?, 'LECTURER', TRUE)`,
            [
                name.trim(),
                normalizedEmail,
                hashedPassword
            ]
        );

        await connection.execute(
            `INSERT INTO lecturer_profiles
                (user_id, staff_number, department, designation)
             VALUES (?, ?, ?, ?)`,
            [
                result.insertId,
                staff_number.trim(),
                department.trim(),
                designation.trim()
            ]
        );

        await connection.commit();

        return res.status(201).json({
            message: "Lecturer account created successfully",
            lecturer: {
                id: result.insertId,
                name: name.trim(),
                email: normalizedEmail,
                staff_number: staff_number.trim(),
                department: department.trim(),
                designation: designation.trim(),
                role: "LECTURER",
                is_active: true
            }
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error("Create lecturer error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email or staff number already exists"
            });
        }

        return res.status(500).json({
            message: "Could not create lecturer account"
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};


// PUT /api/lecturers/:id
// Update lecturer information
exports.updateLecturer = async (req, res) => {
    let connection;

    try {
        const lecturerId = Number(req.params.id);

        const {
            name,
            email,
            staff_number,
            department,
            designation
        } = req.body;

        if (
            !Number.isInteger(lecturerId) ||
            lecturerId < 1
        ) {
            return res.status(400).json({
                message: "Invalid lecturer ID"
            });
        }

        if (
            !name?.trim() ||
            !email?.trim() ||
            !staff_number?.trim() ||
            !department?.trim() ||
            !designation?.trim()
        ) {
            return res.status(400).json({
                message: "All lecturer fields are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [rows] = await connection.execute(
            `SELECT id
             FROM users
             WHERE id = ?
               AND role IN ('LECTURER', 'ADMIN')
             FOR UPDATE`,
            [lecturerId]
        );

        if (!rows.length) {
            await connection.rollback();

            return res.status(404).json({
                message: "Lecturer not found"
            });
        }

        await connection.execute(
            `UPDATE users
             SET name = ?, email = ?
             WHERE id = ?`,
            [name.trim(), normalizedEmail, lecturerId]
        );

        await connection.execute(
            `UPDATE lecturer_profiles
             SET staff_number = ?,
                 department = ?,
                 designation = ?
             WHERE user_id = ?`,
            [
                staff_number.trim(),
                department.trim(),
                designation.trim(),
                lecturerId
            ]
        );

        await connection.commit();

        return res.json({
            message: "Lecturer updated successfully"
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error("Update lecturer error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email or staff number already exists"
            });
        }

        return res.status(500).json({
            message: "Could not update lecturer"
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};


// PATCH /api/lecturers/:id/status
// Activate or deactivate a lecturer
exports.updateLecturerStatus = async (req, res) => {
    try {
        const lecturerId = Number(req.params.id);
        const { is_active } = req.body;

        if (
            !Number.isInteger(lecturerId) ||
            lecturerId < 1 ||
            typeof is_active !== "boolean"
        ) {
            return res.status(400).json({
                message: "Valid lecturer ID and account status are required"
            });
        }

        const [result] = await db.execute(
            `UPDATE users
             SET is_active = ?
             WHERE id = ?
               AND role IN ('LECTURER', 'ADMIN')`,
            [is_active, lecturerId]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Lecturer not found"
            });
        }

        return res.json({
            message: is_active
                ? "Lecturer account activated"
                : "Lecturer account deactivated"
        });

    } catch (error) {
        console.error("Update lecturer status error:", error);

        return res.status(500).json({
            message: "Could not update lecturer status"
        });
    }
};


// PATCH /api/lecturers/:id/promote
// Promote a lecturer to ADMIN
exports.promoteLecturer = async (req, res) => {
    try {
        const lecturerId = Number(req.params.id);

        if (
            !Number.isInteger(lecturerId) ||
            lecturerId < 1
        ) {
            return res.status(400).json({
                message: "Invalid lecturer ID"
            });
        }

        const [result] = await db.execute(
            `UPDATE users
             SET role = 'ADMIN'
             WHERE id = ?
               AND role = 'LECTURER'
               AND is_active = TRUE`,
            [lecturerId]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Active lecturer not found"
            });
        }

        return res.json({
            message: "Lecturer promoted to ADMIN successfully"
        });

    } catch (error) {
        console.error("Promote lecturer error:", error);

        return res.status(500).json({
            message: "Could not promote lecturer"
        });
    }
};
