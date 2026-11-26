const Claim = require("../models/Claim");
const Item = require("../models/Item");

// POST /items/:id/claims
exports.createClaim = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (item.status !== "open") {
      return res.status(409).json({ message: "Item is already claimed or returned" });
    }

    const claim = await Claim.create({ ...req.body, item: item._id });
    res.status(201).json(claim);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET /claims  (?status=&item_id=)
exports.getClaims = async (req, res) => {
  try {
    const { status, item_id } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (item_id) filter.item = item_id;

    const claims = await Claim.find(filter)
      .populate("item", "title type status")
      .sort({ createdAt: -1 });
    res.status(200).json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PATCH /claims/:id  (admin lang)
exports.updateClaim = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status, remarks },
      { new: true, runValidators: true }
    );
    if (!claim) return res.status(404).json({ message: "Claim not found" });

    if (status === "approved") {
      await Item.findByIdAndUpdate(claim.item, { status: "claimed" });
    }

    res.status(200).json(claim);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};