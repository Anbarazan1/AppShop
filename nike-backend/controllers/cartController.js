import CartItem from "../models/cartItem.js";

// 📌 Get all cart items
export const getCartItems = async (req, res) => {
    try {
        const items = await CartItem.find();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 📌 Add item to cart
export const addCartItem = async (req, res) => {
    const { productId, name, size, price, image, qty } = req.body;

    try {
        let existingItem = await CartItem.findOne({ productId, size });
        if (existingItem) {
            existingItem.qty += qty;
            await existingItem.save();
            return res.json(existingItem);
        }

        const newItem = new CartItem({ productId, name, size, price, image, qty });
        await newItem.save();
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 📌 Update qty
export const updateCartItemQty = async (req, res) => {
    const { qty } = req.body;

    try {
        const item = await CartItem.findById(req.params.id);
        if (!item) return res.status(404).json({ message: "Item not found" });

        item.qty = qty;
        await item.save();
        res.json(item);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// 📌 Delete item
export const deleteCartItem = async (req, res) => {
    try {
        const item = await CartItem.findByIdAndDelete(req.params.id);
        if (!item) return res.status(404).json({ message: "Item not found" });

        res.json({ message: "Item removed" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 📊 Cart summary
export const getCartSummary = async (req, res) => {
    try {
        const cart = await CartItem.find();
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const delivery = 50;
        const total = subtotal + delivery;
        res.json({ subtotal, delivery, total });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
