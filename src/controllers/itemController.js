const Item = require("../models/Item");

// GET /items  (may filters: ?category=&status=&type=&q=)
exports.getItems = async (req, res) => {
  try {
    const { category, status, type, q } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (q) filter.title = { $regex: q, $options: "i" };

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /items/:id
exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.status(200).json(item);
  } catch (error) {
    res.status(400).json({ message: "Invalid item ID" });
  }
};

// POST /items  (kailangan ng login)
exports.createItem = async (req, res) => {
  try {
    const item = await Item.create({ ...req.body, owner: req.user._id });
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT /items/:id
exports.updateItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.status(200).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE /items/:id
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ message: "Invalid item ID" });
  }
};

// PATCH /items/:id/status  (admin lang)
exports.updateItemStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.status(200).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};