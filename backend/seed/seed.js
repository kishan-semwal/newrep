require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Sale = require("../models/Sale");

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log("Seeding started...");

  await User.deleteMany({});
  await Sale.deleteMany({});

  const hashed = await bcrypt.hash("pass123", 10);

  await User.create([
    { email: "viewer@vite.co.in", password: hashed, role: "viewer" },
    { email: "analyst@vite.co.in", password: hashed, role: "analyst" },
  ]);

  const sample = [
    { date: "2025-01-10", product: "Widget A", category: "Gadget", amount: 120 },
    { date: "2025-02-12", product: "Widget B", category: "Hardware", amount: 250 },
    { date: "2025-03-05", product: "Gizmo", category: "Electronics", amount: 180 },
    { date: "2025-04-24", product: "Sprocket", category: "Tools", amount: 300 },
    { date: "2025-05-16", product: "Doohickey", category: "Accessories", amount: 90 },
  ];

  await Sale.insertMany(sample);

  console.log("Seeded successfully!");
  process.exit();
});
