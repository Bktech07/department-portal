
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const controller = require("../controllers/announcementController");

// Public
router.get("/", controller.getAnnouncements);

// Administrator operations
router.post(
    "/",
    auth,
    allowRoles("ADMIN", "SUPER_ADMIN"),
    controller.createAnnouncement
);

router.put(
    "/:id",
    auth,
    allowRoles("ADMIN", "SUPER_ADMIN"),
    controller.updateAnnouncement
);

router.delete(
    "/:id",
    auth,
    allowRoles("ADMIN", "SUPER_ADMIN"),
    controller.deleteAnnouncement
);

module.exports = router;
