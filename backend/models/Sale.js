const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  date: { type: String },
  product: { type: String },
  category: { type: String },
  amount: { type: Number },
});

module.exports = mongoose.model("Sale", saleSchema);
