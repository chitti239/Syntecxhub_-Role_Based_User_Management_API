require("dotenv").config();

const JWT_SECRET = process.env.JWT_SECRET || "supersecret_change_me";
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/rbac_demo";
const PORT = process.env.PORT || 4000;

module.exports = {JWT_SECRET,MONGO_URI,PORT};