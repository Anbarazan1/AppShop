import express from "express";
import {
  getCartItems,
  addCartItem,
  updateCartItemQty,
  deleteCartItem,
  getCartSummary,
} from "../controllers/cartController.js";

const router = express.Router();

router.get("/", getCartItems);
router.post("/", addCartItem);
router.put("/:id", updateCartItemQty);
router.delete("/:id", deleteCartItem);
router.get("/summary", getCartSummary);

export default router;
