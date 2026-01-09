const db = require("../config/db");

exports.getUser = (req, res) => {
  db.query("SELECT * FROM users", (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
};

exports.getUserById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM users WHERE id = ?", [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows[0]);
  });
};

exports.createUser = (req, res) => {
  const { name, email, phone, age } = req.body;
  db.query(
    "INSERT INTO users (name, email, phone, age) VALUES (?, ?, ?, ?)",
    [name, email, phone, age],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: "success", id: result.insertId });
    }
  );
};

exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email, age, phone } = req.body;
  db.query(
    "UPDATE users SET name=?, email=?, phone=?, age=? WHERE id=?",
    [name, email, phone, age, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: "success", updated: result.affectedRows });
    }
  );
};

exports.deleteUser = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM users WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: "success", deleted: result.affectedRows });
  });
};
