import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  name: String,
  size: String,
  price: Number,
  image: String,
  qty: Number
});

const CartItem = mongoose.model("CartItem", cartItemSchema);

export default CartItem;
