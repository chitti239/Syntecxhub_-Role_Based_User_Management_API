// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { MONGO_URI, PORT } = require("./config");
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const { authRequired } = require("./middleware/auth");
const auditRoutes = require("./routes/audit");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/audit", auditRoutes);

app.get("/me", authRequired, (req, res) => {
  res.json({ user: req.user });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Mongo connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Mongo connection error", err);
  });