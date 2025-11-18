const express = require("express");
const auth = require("../middleware/authMiddleware");
const Sale = require("../models/Sale");
const router = express.Router();

router.get("/metrics", auth, async (req, res) => {
  const sales = await Sale.find();

  const totalSales = sales.reduce((a, b) => a + b.amount, 0);
  const totalOrders = sales.length;
  const inventoryCount = new Set(sales.map(s => s.product)).size;

  res.json({ totalSales, totalOrders, inventoryCount });
});

router.get("/chart", auth, async (req, res) => {
  const sales = await Sale.find();

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const data = Array(12).fill(0);

  sales.forEach((sale) => {
    let m = parseInt(sale.date.split("-")[1]) - 1;
    data[m] += sale.amount;
  });

  res.json({ labels: months, data });
});

router.get("/sales", auth, async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 5;

  const sales = await Sale.find()
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(sales);
});

module.exports = router;
