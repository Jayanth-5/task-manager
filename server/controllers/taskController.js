const pool = require("../models/db");
exports.getAllTasks = async (req, res) => {
  try { const r = await pool.query("SELECT * FROM tasks ORDER BY created_at DESC"); res.json(r.rows); }
  catch (err) { res.status(500).json({ error: err.message }); }
};
exports.createTask = async (req, res) => {
  const { title, description, status, priority } = req.body;
  try {
    const r = await pool.query(
      "INSERT INTO tasks (title, description, status, priority) VALUES ($1,$2,$3,$4) RETURNING *",
      [title, description, status||"todo", priority||"medium"]
    );
    res.status(201).json(r.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
exports.updateTask = async (req, res) => {
  const { title, description, status, priority } = req.body;
  try {
    const r = await pool.query(
      "UPDATE tasks SET title=$1, description=$2, status=$3, priority=$4 WHERE id=$5 RETURNING *",
      [title, description, status, priority, req.params.id]
    );
    res.json(r.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
exports.deleteTask = async (req, res) => {
  try { await pool.query("DELETE FROM tasks WHERE id=$1", [req.params.id]); res.json({ message: "Deleted" }); }
  catch (err) { res.status(500).json({ error: err.message }); }
};
