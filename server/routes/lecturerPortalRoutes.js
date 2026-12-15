
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const lecturerPortalController = require(
    "../controllers/lecturerPortalController"
);

// Only authenticated lecturers can access these routes.
router.use(auth, allowRoles("LECTURER"));

router.get(
    "/profile",
    lecturerPortalController.getProfile
);

module.exports = router;
