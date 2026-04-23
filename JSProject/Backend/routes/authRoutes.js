const express = require("express");
const router = express.Router();

router.post("/register", (req, res) => {
  res.json({ message: "Registered successfully" });
});

router.post("/login", (req, res) => {
  res.json({ message: "Login success", user: req.body });
});

module.exports = router;