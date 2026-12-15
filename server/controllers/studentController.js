
const db = require("../config/db");
const crypto = require("crypto");

// GET /api/student/profile
exports.getProfile = async (req, res) => {
    try {
        const [rows] = await db.execute(
            `SELECT
                u.id,
                u.name,
                u.email,
                u.role,
                sp.registration_number,
                sp.course,
                sp.year_of_study
             FROM users u
             INNER JOIN student_profiles sp
                ON u.id = sp.user_id
             WHERE u.id = ?
             LIMIT 1`,
            [req.user.id]
        );

        if (!rows.length) {
            return res.status(404).json({
                message: "Student profile not found"
            });
        }

        return res.json(rows[0]);

    } catch (error) {
        console.error("Get student profile error:", error);

        return res.status(500).json({
            message: "Could not retrieve student profile"
        });
    }
};


// PUT /api/student/profile
exports.updateProfile = async (req, res) => {
    let connection;

    try {
        const {
            name,
            registration_number,
            course,
            year_of_study
        } = req.body;

        if (
            !name?.trim() ||
            !registration_number?.trim() ||
            !course?.trim() ||
            year_of_study === undefined ||
            year_of_study === null
        ) {
            return res.status(400).json({
                message: "All profile fields are required"
            });
        }

        const normalizedName = name.trim();
        const normalizedRegNumber = registration_number.trim();
        const normalizedCourse = course.trim();
        const studyYear = Number(year_of_study);

        if (
            normalizedName.length > 150 ||
            normalizedRegNumber.length > 50 ||
            normalizedCourse.length > 150
        ) {
            return res.status(400).json({
                message: "One or more fields exceed the allowed length"
            });
        }

        if (
            !Number.isInteger(studyYear) ||
            studyYear < 1 ||
            studyYear > 10
        ) {
            return res.status(400).json({
                message: "Invalid year of study"
            });
        }

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [profile] = await connection.execute(
            `SELECT user_id
             FROM student_profiles
             WHERE user_id = ?
             LIMIT 1`,
            [req.user.id]
        );

        if (!profile.length) {
            await connection.rollback();

            return res.status(404).json({
                message: "Student profile not found"
            });
        }

        await connection.execute(
            `UPDATE users
             SET name = ?
             WHERE id = ? AND role = 'STUDENT'`,
            [normalizedName, req.user.id]
        );

        await connection.execute(
            `UPDATE student_profiles
             SET registration_number = ?,
                 course = ?,
                 year_of_study = ?
             WHERE user_id = ?`,
            [
                normalizedRegNumber,
                normalizedCourse,
                studyYear,
                req.user.id
            ]
        );

        await connection.commit();

        return res.json({
            message: "Student profile updated successfully"
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error("Update student profile error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "That registration number is already in use"
            });
        }

        return res.status(500).json({
            message: "Could not update student profile"
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};


// POST /api/student/my-requests
exports.createStudentRequest = async (req, res) => {
    try {
        const { category_id, description } = req.body;

        if (
            !category_id ||
            !description?.trim()
        ) {
            return res.status(400).json({
                message: "Category and description are required"
            });
        }

        if (
            !/^\d+$/.test(String(category_id)) ||
            description.trim().length > 5000
        ) {
            return res.status(400).json({
                message: "Invalid category or description"
            });
        }

        const [students] = await db.execute(
            `SELECT
                u.name,
                u.email,
                sp.registration_number
             FROM users u
             INNER JOIN student_profiles sp
                ON u.id = sp.user_id
             WHERE u.id = ?
               AND u.role = 'STUDENT'
               AND u.is_active = TRUE
             LIMIT 1`,
            [req.user.id]
        );

        if (!students.length) {
            return res.status(403).json({
                message: "Active student account required"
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

        const student = students[0];

        const reference =
            "REQ-" +
            crypto.randomBytes(5).toString("hex").toUpperCase();

        const [result] = await db.execute(
            `INSERT INTO service_requests
             (
                reference_code,
                category_id,
                student_name,
                registration_number,
                email,
                description,
                user_id
             )
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                reference,
                category_id,
                student.name,
                student.registration_number,
                student.email,
                description.trim(),
                req.user.id
            ]
        );

        return res.status(201).json({
            message: "Service request submitted successfully",
            request: {
                id: result.insertId,
                reference_code: reference,
                status: "PENDING"
            }
        });

    } catch (error) {
        console.error("Student request submission error:", error);

        return res.status(500).json({
            message: "Could not submit service request"
        });
    }
};


// GET /api/student/my-requests
exports.getMyRequests = async (req, res) => {
    try {
        const [rows] = await db.execute(
            `SELECT
                r.id,
                r.reference_code,
                r.description,
                r.status,
                r.created_at,
                c.category_name
             FROM service_requests r
             INNER JOIN request_categories c
                ON r.category_id = c.id
             WHERE r.user_id = ?
             ORDER BY r.created_at DESC`,
            [req.user.id]
        );

        return res.json(rows);

    } catch (error) {
        console.error("Get student requests error:", error);

        return res.status(500).json({
            message: "Could not retrieve your service requests"
        });
    }
};
