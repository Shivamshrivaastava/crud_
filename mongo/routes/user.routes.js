const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/user.model");

const router = express.Router();

router.post("/users", async (req, res) => {
  const { name, email, age, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const exists = await User.findOne({ email });
  if (exists) {
    return res.json({ message: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    age,
    password: hashedPassword,
  });

  res.json({ message: "User created", userId: user._id });
});

router.get("/users", async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

router.get("/users/:id", async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  res.json(user || {});
});

router.put("/users/:id", async (req, res) => {
  const { name, age } = req.body;

  await User.findByIdAndUpdate(req.params.id, {
    name,
    age,
  });

  res.json({ message: "User updated successfully" });
});

router.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted successfully" });
});

module.exports = router;
