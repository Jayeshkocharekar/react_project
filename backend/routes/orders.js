import express from "express";
import Order from "../models/Order.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// PLACE ORDER
router.post("/", protect, async (req, res) => {

  const newOrder = new Order({
    items: req.body.items,
    total: req.body.total,
    user: req.user.id
  });

  await newOrder.save();

  res.json(newOrder);
});

// GET USER ORDERS
router.get("/my", protect, async (req, res) => {

  const orders = await Order.find({
    user: req.user.id
  });

  res.json(orders);
});

// ADMIN: GET ALL ORDERS
router.get("/", protect, async (req, res) => {

  if (req.user.role !== "admin")
    return res.status(403).json({ msg: "Not allowed" });

  const orders = await Order.find();

  res.json(orders);
});

export default router;