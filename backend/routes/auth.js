const express = require("express");
const jwt     = require("jsonwebtoken");
const User    = require("../models/User");

const router = express.Router();

const genToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

// POST /api/auth/register
router.post("/register", async (req, res) => {
  const { name, phone, password } = req.body;
  try {
    if (await User.findOne({ phone }))
      return res.status(400).json({ message: "Phone already registered" });

    const user = await User.create({ name, phone, password });
    res.status(201).json({
      _id: user._id, name: user.name,
      phone: user.phone, token: genToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { phone, password } = req.body;
  try {
    const user = await User.findOne({ phone });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id, name: user.name,
        phone: user.phone, token: genToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
