const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  city: String,
  address: String,
  paymentMethod: String,
  orderDate: Date,
});

module.exports = mongoose.model(
  "Order",
  orderSchema
);