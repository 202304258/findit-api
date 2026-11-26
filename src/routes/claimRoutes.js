const express = require("express");
const router = express.Router();
const { getClaims, updateClaim } = require("../controllers/claimController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/", protect, getClaims);
router.patch("/:id", protect, adminOnly, updateClaim);

module.exports = router;