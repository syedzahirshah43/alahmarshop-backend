const mongoose = require("mongoose");
require("dotenv").config();

const Order = require("./models/Order");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.json({
    message: "AlahmarShop Backend Running",
  });
});

app.post("/api/orders", async (req, res) => {
  try {
    const order = new Order(req.body);

    await order.save();

    console.log("New Order Saved");

    res.json({
      success: true,
      message: "Order Saved",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});