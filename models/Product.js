const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  category: { type: String, required: true }, // "mens", "womens", "kits"
  name: { type: String, required: true },
  price: { type: Number, required: true }
});

module.exports = mongoose.model("Product", ProductSchema);
