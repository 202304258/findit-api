require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const itemRoutes = require("./routes/itemRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const claimRoutes = require("./routes/claimRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Ihain ang frontend (public folder)
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api", (req, res) => {
  res.status(200).json({ message: "FindIt API is running" });
});

app.use("/items", itemRoutes);
app.use("/categories", categoryRoutes);
app.use("/claims", claimRoutes);
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});