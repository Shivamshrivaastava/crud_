const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();

router.post("/users", async (req, res) => {
  const { name, email, age, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name, email, age, password) VALUES (?, ?, ?, ?)",
    [name, email, age || null, hashedPassword],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.json({ message: "Email already exists" });
        }
        return res.status(500).json(err);
      }

      res.json({
        message: "User created successfully",
        userId: result.insertId
      });
    }
  );
});

router.get("/users", (req, res) => {
  db.query(
    "SELECT id, name, email, age FROM users",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

router.get("/users/:id", (req, res) => {
  db.query(
    "SELECT id, name, email, age FROM users WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0] || {});
    }
  );
});

router.put("/users/:id", (req, res) => {
  const { name, age } = req.body;

  db.query(
    "UPDATE users SET name=?, age=? WHERE id=?",
    [name, age, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User updated successfully" });
    }
  );
});

router.delete("/users/:id", (req, res) => {
  db.query(
    "DELETE FROM users WHERE id=?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User deleted successfully" });
    }
  );
});

module.exports = router;
