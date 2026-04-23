const express = require("express");
const fs = require("fs");
const router = express.Router();

const ORDERS_FILE = "./backend/data/orders.json";

// SAVE ORDER
router.post("/", (req, res) => {
  const { email, items, total } = req.body;

  let orders = JSON.parse(fs.readFileSync(ORDERS_FILE));

  orders.push({ email, items, total });

  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders));

  res.json({ message: "Order saved" });
});

module.exports = router;