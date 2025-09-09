import express from "express";
import mongoose from "mongoose";

const router = express.Router();

const orderSchema = new mongoose.Schema({
  items: [
    {
      id: String,
      size: String,
      qty: Number
    }
  ],
  name: String,
  address: String,
  phone: String,
  payment: String,
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", orderSchema);

router.post("/", async (req, res) => {
  const { items, name, address, phone, payment } = req.body;

  if (!items?.length || !name || !address || !phone || !payment) {
    return res.status(400).json({ error: "Missing required order fields" });
  }

  try {
    const order = new Order({ items, name, address, phone, payment });
    await order.save();
    res.status(201).json({ message: "Order placed successfully" });
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

export default router;
