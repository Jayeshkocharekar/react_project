import express from "express";
import Menu from "../models/Menu.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all menu
router.get("/", async (req, res) => {
  const menu = await Menu.find();
  res.json(menu);
});

// ADD item (Admin only)
router.post("/", protect, async (req, res) => {

  if (req.user.role !== "admin")
    return res.status(403).json({ msg: "Not allowed" });

  const item = new Menu(req.body);
  await item.save();

  res.json(item);
});

// DELETE item
router.delete("/:id", protect, async (req, res) => {

  if (req.user.role !== "admin")
    return res.status(403).json({ msg: "Not allowed" });

  await Menu.findByIdAndDelete(req.params.id);

  res.json({ msg: "Deleted" });
});

export default router;