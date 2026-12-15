
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }


        const [users] = await db.execute(
            `SELECT
                u.id,
                u.name,
                u.email,
                u.password,
                u.role,
                u.is_active,
                sp.registration_number,
                sp.course,
                sp.year_of_study
            FROM users u
            LEFT JOIN student_profiles sp
                ON u.id = sp.user_id
            WHERE u.email = ?
            LIMIT 1`,
            [email]
        );


        if (!users.length) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const user = users[0];

        if (!user.is_active) {
            return res.status(403).json({
                message: "Your account has been deactivated"
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
        
            { expiresIn: "4h" }
        );

        return res.json({
            message: "Login successful",
            token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                registration_number: user.registration_number,
                course: user.course,
                year_of_study: user.year_of_study
            },


            admin: ["ADMIN", "SUPER_ADMIN"].includes(user.role)
                ? {
                    id: user.id,
                    name: user.name,
                    email: user.email
            }
            : null
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Login failed"
        });
    }
};

exports.registerStudent = async (req, res) => {
    let connection;

    try {
        const {
            name,
            email,
            password,
            registration_number,
            course,
            year_of_study
        } = req.body;

        // Validate required fields
        if (
            !name?.trim() ||
            !email?.trim() ||
            !password ||
            !registration_number?.trim() ||
            !course?.trim() ||
            year_of_study === undefined ||
            year_of_study === null
        ) {
            return res.status(400).json({
                message: "All registration fields are required"
            });
        }

        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedRegNumber = registration_number.trim();
        const normalizedCourse = course.trim();
        const studyYear = Number(year_of_study);

        // Validate field lengths
        if (
            normalizedName.length > 150 ||
            normalizedEmail.length > 150 ||
            normalizedRegNumber.length > 50 ||
            normalizedCourse.length > 150
        ) {
            return res.status(400).json({
                message: "One or more fields exceed the allowed length"
            });
        }

        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please provide a valid email address"
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        // Validate year of study
        if (
            !Number.isInteger(studyYear) ||
            studyYear < 1 ||
            studyYear > 10
        ) {
            return res.status(400).json({
                message: "Invalid year of study"
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Start database transaction
        connection = await db.getConnection();

        await connection.beginTransaction();

        // Create student user
        const [userResult] = await connection.execute(
            `INSERT INTO users
             (name, email, password, role, is_active)
             VALUES (?, ?, ?, 'STUDENT', TRUE)`,
            [
                normalizedName,
                normalizedEmail,
                hashedPassword
            ]
        );

        const userId = userResult.insertId;

        // Create student profile
        await connection.execute(
            `INSERT INTO student_profiles
             (user_id, registration_number, course, year_of_study)
             VALUES (?, ?, ?, ?)`,
            [
                userId,
                normalizedRegNumber,
                normalizedCourse,
                studyYear
            ]
        );

        await connection.commit();

        // Generate authentication token
        const token = jwt.sign(
            {
                id: userId,
                email: normalizedEmail,
                role: "STUDENT"
            },
            process.env.JWT_SECRET,
            { expiresIn: "4h" }
        );

        return res.status(201).json({
            message: "Student account created successfully",
            token,
            user: {
                id: userId,
                name: normalizedName,
                email: normalizedEmail,
                role: "STUDENT",
                registration_number: normalizedRegNumber,
                course: normalizedCourse,
                year_of_study: studyYear
            }
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error("Student registration error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email or registration number is already registered"
            });
        }

        return res.status(500).json({
            message: "Student registration failed"
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};
