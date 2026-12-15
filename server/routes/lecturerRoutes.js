
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const lecturerController = require("../controllers/lecturerController");

// All lecturer management routes require authentication.
router.use(auth);

// ADMIN and SUPER_ADMIN permissions
router.get(
    "/",
    allowRoles("ADMIN", "SUPER_ADMIN"),
    lecturerController.getLecturers
);

router.post(
    "/",
    allowRoles("ADMIN", "SUPER_ADMIN"),
    lecturerController.createLecturer
);

router.put(
    "/:id",
    allowRoles("ADMIN", "SUPER_ADMIN"),
    lecturerController.updateLecturer
);

router.patch(
    "/:id/status",
    allowRoles("ADMIN", "SUPER_ADMIN"),
    lecturerController.updateLecturerStatus
);

// Only SUPER_ADMIN can grant ADMIN privileges.
router.patch(
    "/:id/promote",
    allowRoles("SUPER_ADMIN"),
    lecturerController.promoteLecturer
);

module.exports = router;
