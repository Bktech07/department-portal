
const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,

    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 0,
    idleTimeout: 10000,
    connectTimeout: 10000,

    enableKeepAlive: true,
    keepAliveInitialDelay: 10000
});

const TRANSIENT_CONNECTION_ERRORS = new Set([
    "ECONNRESET",
    "PROTOCOL_CONNECTION_LOST",
    "EPIPE",
    "ETIMEDOUT",
    "ENOTCONN"
]);

function isTransientConnectionError(error) {
    return Boolean(error && TRANSIENT_CONNECTION_ERRORS.has(error.code));
}

function wrapWithRetry(fn) {
    return async (...args) => {
        try {
            return await fn(...args);
        } catch (error) {
            if (!isTransientConnectionError(error)) {
                throw error;
            }
            return fn(...args);
        }
    };
}

const originalQuery = db.query.bind(db);
const originalExecute = db.execute.bind(db);
const originalGetConnection = db.getConnection.bind(db);

db.query = wrapWithRetry(originalQuery);
db.execute = wrapWithRetry(originalExecute);
db.getConnection = async () => {
    const connection = await originalGetConnection();
    try {
        await connection.ping();
        return connection;
    } catch (error) {
        connection.destroy();
        if (!isTransientConnectionError(error)) {
            throw error;
        }
        return originalGetConnection();
    }
};

db.on("connection", (connection) => {
    console.log("New MySQL connection established:", connection.threadId);
});

db.on("error", (error) => {
    console.error("MySQL pool error:", error.code, error.message);
});

module.exports = db;
