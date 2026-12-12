const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const controller = require("../controllers/requestController");

router.get("/categories", controller.getCategories);

router.post("/", controller.createRequest);

router.get("/track/:reference", controller.trackRequest);

router.get("/", auth, controller.getRequests);

router.put("/:id", auth, controller.updateRequest);

router.delete("/:id", auth, controller.deleteRequest);

module.exports = router;