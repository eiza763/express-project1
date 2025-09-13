{/*const express = require("express");
const router = express.Router();

const { 
  registerUser, 
  loginUser, 
  currentUser 
} = require("../Controllers/userController");

const validateToken = require("../middleware/validateTokenHandler");

// @route   POST /api/users/register
// @desc    Register a new user
router.post("/register", registerUser);

// @route   POST /api/users/login
// @desc    Login user
router.post("/login", loginUser);

// @route   GET /api/users/current
// @desc    Get current user info (protected route)
router.get("/current", validateToken, currentUser);

module.exports = router;*/}


const express = require("express");
const router = express.Router();
const { registerUser, loginUser, currentUser } = require("../Controllers/userController");


// @route   POST /api/users/register
// @desc    Register a new user
router.post("/register", (req, res) => {
  res.json({ message: "Register the user" });
});

// @route   POST /api/users/login
// @desc    Login user
router.post("/login", (req, res) => {
  res.json({ message: "Login user" });
});

// @route   GET /api/users/current
// @desc    Get current user info
router.get("/current", (req, res) => {
  res.json({ message: "Current user information" });
});

module.exports = router;


