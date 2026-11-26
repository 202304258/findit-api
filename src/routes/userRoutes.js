const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const Item = require("../models/Item");

// GET /users/me
router.get("/me", protect, (req, res) => {
  res.status(200).json(req.user);
});

// GET /users/me/items
router.get("/me/items", protect, async (req, res) => {
  try {
    const { type, status } = req.query;
    const filter = { owner: req.user._id };
    if (type) filter.type = type;
    if (status) filter.status = status;

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;