const express = require("express");
const AuditLog = require("../models/AuditLog");
const { authRequired, requireRole } = require("../middleware/auth");

const router = express.Router();

router.use(authRequired, requireRole("admin"));

router.get("/logs", async (req, res) => {
  const logs = await AuditLog.find()
    .populate("actorId", "email role")
    .populate("targetUserId", "email role")
    .sort({ createdAt: -1 })
    .limit(100);

  res.json(logs);
});

module.exports = router;