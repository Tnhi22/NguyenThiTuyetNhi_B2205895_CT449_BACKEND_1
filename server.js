const app = require("./app");

// Cổng mặc định
const PORT = process.env.PORT || 3000;

// Lắng nghe các request
app.listen(PORT, () => {
  console.log(`✅ Server đang chạy ở cổng ${PORT}.`);
});
