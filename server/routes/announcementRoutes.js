const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const controller = require("../controllers/announcementController");

router.get("/", controller.getAnnouncements);

router.post("/", auth, controller.createAnnouncement);

router.put("/:id", auth, controller.updateAnnouncement);

router.delete("/:id", auth, controller.deleteAnnouncement);

module.exports = router;