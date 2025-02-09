//User login handling

const express = require("express");
const auth = require("../firebase"); // Firebase setup
const jwt = require("jsonwebtoken");
require("dotenv").config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

// Login with Firebase Token
router.post("/login", async (req, res) => {
  const { firebaseToken } = req.body;

  try {
    const decodedToken = await auth.verifyIdToken(firebaseToken);
    const userId = decodedToken.uid;

    // Generate JWT
    const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });

    res.json({ success: true, token });
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid Firebase Token" });
  }
});

module.exports = router;
