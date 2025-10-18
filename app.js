const express = require("express");
const cors = require("cors");

const app = express();

// Middleware xử lý JSON & CORS
app.use(cors());
app.use(express.json());

// Route test (để kiểm tra server)
app.get("/", (req, res) => {
  res.json({ message: "Welcome to ContactBook application." });
});

// Routes
const contactRoutes = require("./app/routes/contract.route");
app.use("/api/contacts", contactRoutes);
module.exports = app;
