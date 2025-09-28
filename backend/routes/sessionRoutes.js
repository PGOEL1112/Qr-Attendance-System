const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { createSession, getSessions, deleteSession } = require("../controllers/sessionController");

router.post("/", protect, createSession);
router.get("/", protect, getSessions);
router.delete("/:id", protect, deleteSession); // ✅ Delete route

module.exports = router;
