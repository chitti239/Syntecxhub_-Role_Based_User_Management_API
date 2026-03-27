// routes/admin.js
const express = require("express");
const User = require("../models/User");
const { authRequired, requireRole } = require("../middleware/auth");
const { logAction } = require("../middleware/audit");

const router = express.Router();

router.use(authRequired, requireRole("admin"));

router.param("id", async (req, res, next, id) => {
  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    req.targetUser = user;
    next();
  } catch (err) {
    return res.status(400).json({ message: "Invalid user id" });
  }
});

router.get("/users", async (req, res) => {
  const users = await User.find().select("-passwordHash");
  res.json(users);
});

router.patch(
  "/users/:id/block",
  logAction({ action: "BLOCK_USER" }),
  async (req, res) => {
    req.targetUser.isBlocked = true;
    await req.targetUser.save();
    res.json({ message: "User blocked", userId: req.targetUser._id });
  }
);

router.patch(
  "/users/:id/unblock",
  logAction({ action: "UNBLOCK_USER" }),
  async (req, res) => {
    req.targetUser.isBlocked = false;
    await req.targetUser.save();
    res.json({ message: "User unblocked", userId: req.targetUser._id });
  }
);

router.patch(
  "/users/:id/promote",
  logAction({ action: "PROMOTE_USER" }),
  async (req, res) => {
    req.targetUser.role = "admin";
    await req.targetUser.save();
    res.json({ message: "User promoted to admin", userId: req.targetUser._id });
  }
);

router.patch(
  "/users/:id/demote",
  logAction({ action: "DEMOTE_USER" }),
  async (req, res) => {
    req.targetUser.role = "user";
    await req.targetUser.save();
    res.json({ message: "User demoted to user", userId: req.targetUser._id });
  }
);

module.exports = router;