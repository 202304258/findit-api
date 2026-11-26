const express = require("express");
const router = express.Router();
const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  updateItemStatus,
} = require("../controllers/itemController");
const { createClaim } = require("../controllers/claimController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/", getItems);
router.get("/:id", getItemById);
router.post("/", protect, createItem);
router.put("/:id", protect, updateItem);
router.delete("/:id", protect, deleteItem);
router.patch("/:id/status", protect, adminOnly, updateItemStatus);
router.post("/:id/claims", protect, createClaim);

module.exports = router;