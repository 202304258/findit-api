const categories = [
  { id: 1, name: "wallet" },
  { id: 2, name: "bag" },
  { id: 3, name: "id" },
  { id: 4, name: "gadget" },
  { id: 5, name: "keys" },
  { id: 6, name: "clothing" },
  { id: 7, name: "books" },
  { id: 8, name: "other" },
];

exports.getCategories = (req, res) => {
  res.status(200).json(categories);
};