
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const controller = require("../controllers/requestController");

// Public routes
router.get("/categories", controller.getCategories);

router.post("/", controller.createRequest);

router.get("/track/:reference", controller.trackRequest);

// Administrator routes
router.get(
    "/",
    auth,
    allowRoles("ADMIN", "SUPER_ADMIN"),
    controller.getRequests
);

router.put(
    "/:id",
    auth,
    allowRoles("ADMIN", "SUPER_ADMIN"),
    controller.updateRequest
);

router.delete(
    "/:id",
    auth,
    allowRoles("ADMIN", "SUPER_ADMIN"),
    controller.deleteRequest
);

module.exports = router;
