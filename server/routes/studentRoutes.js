
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const controller = require("../controllers/studentController");

// All routes require an authenticated student.
router.use(auth, allowRoles("STUDENT"));

router.get("/profile", controller.getProfile);

router.put("/profile", controller.updateProfile);

router.post("/my-requests", controller.createStudentRequest);

router.get("/my-requests", controller.getMyRequests);

module.exports = router;
