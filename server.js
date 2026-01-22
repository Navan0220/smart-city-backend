require("dotenv").config(); // MUST be line 1

const express = require("express");
const mongoose = require("mongoose");

const complaintRoutes = require("./routes/complaintRoutes");

const app = express();

// Middleware
app.use(express.json());

// Debug
console.log("MONGO_URI =", process.env.MONGO_URI);

// Connect DB FIRST, then start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");

    // Routes AFTER DB connection
    app.use("/api/complaints", complaintRoutes);

    const PORT = 5000;
    app.listen(PORT, () => {
      console.log(`🟢 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
