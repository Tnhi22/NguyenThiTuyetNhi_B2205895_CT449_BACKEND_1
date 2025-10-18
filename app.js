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

// Có thể import thêm routes ở đây sau này
// require("./app/routes/contact.routes")(app);

module.exports = app;
