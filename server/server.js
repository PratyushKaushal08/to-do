const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");

// =======================
// LOAD ENV VARIABLES
// =======================
dotenv.config();

// =======================
// CONNECT DATABASE
// =======================
connectDB();

// =======================
// INIT APP
// =======================
const app = express();

// =======================
// MIDDLEWARE (ORDER MATTERS )
// =======================

// CORS MUST COME FIRST
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,              // allow cookies
  })
);

// Parse JSON body
app.use(express.json());

// Parse cookies
app.use(cookieParser());

// =======================
// ROUTES
// =======================

// Auth routes (register, login)
app.use("/api/auth", require("./routes/authroutes"));

// Todo routes (protected)
app.use("/api/todos", require("./routes/todoroutes"));

// =======================
// PROTECTED TEST ROUTE
// =======================
const { protect } = require("./middleware/authmiddleware");

app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "You are authorized",
    user: req.user,
  });
});

// =======================
// ROOT ROUTE
// =======================
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// =======================
// START SERVER
// =======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
