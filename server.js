const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ Mongo error:", err));

// Example schema + model
const Post = mongoose.model("Post", new mongoose.Schema({
  username: String,
  message: String,
}));

// Routes
app.get("/", (req, res) => {
  res.send("Freedom backend is running 🚀");
});

app.get("/posts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

app.post("/posts", async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.json(post);
});

// Start server
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
