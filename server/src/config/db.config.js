const mongoose = require("mongoose");
require("dotenv").config();

const url = process.env.MONGODB_URL;

async function connection() {
  try {
    await mongoose.connect(url);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection error:", error);
  }
}

module.exports = connection;
