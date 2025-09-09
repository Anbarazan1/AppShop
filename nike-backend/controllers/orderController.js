// controllers/orderController.js
import Order from "../models/order.js";

export const placeOrder = async (req, res) => {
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
};
