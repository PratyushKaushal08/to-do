const express = require("express");
const {
  registerUser,
  loginUser,
} = require("../controllers/authcontroller");

const router = express.Router();

// =======================
// AUTH ROUTES
// =======================

// Register user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Logout user (CLEAR JWT COOKIE)
router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false, // must be false on localhost
  });

  res.json({ message: "Logged out successfully" });
});

module.exports = router;
