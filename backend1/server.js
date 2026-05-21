const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const pool = require("./db");

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

const SECRET_KEY = "mysecretkey";

app.post("/api/login", async (req, res) => {
  const { name, password } = req.body;
  try {
    const result = await pool.query("SELECT * FROM users WHERE name=$1 AND password=$2", [name, password]);
    if (result.rows.length > 0) {
      const token = jwt.sign({ name }, SECRET_KEY, { expiresIn: "1h" });
      return res.json({ success: true, token });
    }
    return res.json({ success: false });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/register", async (req, res) => {
  const { name, password } = req.body;
  try {
    const check = await pool.query("SELECT * FROM users WHERE name=$1", [name]);
    if (check.rows.length > 0) return res.json({ exists: true });
    await pool.query("INSERT INTO users (name, password) VALUES ($1, $2)", [name, password]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get("/api/students", async (req, res) => {
  try { const result = await pool.query("SELECT * FROM students ORDER BY id"); res.json(result.rows); }
  catch (err) { console.error("❌", err.message); res.status(500).json({ error: err.message }); }
});
app.post("/api/students", async (req, res) => {
  try {
    const { nom, prenom } = req.body;
    console.log("📥 student:", nom, prenom);
    const result = await pool.query("INSERT INTO students (nom, prenom) VALUES ($1, $2) RETURNING *", [nom, prenom]);
    res.json(result.rows[0]);
  } catch (err) { console.error("❌", err.message); res.status(500).json({ error: err.message }); }
});
app.put("/api/students/:id", async (req, res) => {
  try {
    const { nom, prenom } = req.body;
    const result = await pool.query("UPDATE students SET nom=$1, prenom=$2 WHERE id=$3 RETURNING *", [nom, prenom, req.params.id]);
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});
app.delete("/api/students/:id", async (req, res) => {
  try { await pool.query("DELETE FROM students WHERE id=$1", [req.params.id]); res.json({ success: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.get("/api/evenements", async (req, res) => {
  try { const result = await pool.query("SELECT * FROM evenements ORDER BY id"); res.json(result.rows); }
  catch (err) { console.error("❌", err.message); res.status(500).json({ error: err.message }); }
});
app.post("/api/evenements", async (req, res) => {
  try {
    const { titre, date } = req.body;
    console.log("📥 evenement:", titre, date);
    const result = await pool.query("INSERT INTO evenements (titre, date) VALUES ($1, $2) RETURNING *", [titre, date]);
    res.json(result.rows[0]);
  } catch (err) { console.error("❌", err.message); res.status(500).json({ error: err.message }); }
});
app.put("/api/evenements/:id", async (req, res) => {
  try {
    const { titre, date } = req.body;
    const result = await pool.query("UPDATE evenements SET titre=$1, date=$2 WHERE id=$3 RETURNING *", [titre, date, req.params.id]);
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});
app.delete("/api/evenements/:id", async (req, res) => {
  try { await pool.query("DELETE FROM evenements WHERE id=$1", [req.params.id]); res.json({ success: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.get("/api/rattrapages", async (req, res) => {
  try { const result = await pool.query("SELECT * FROM rattrapages ORDER BY id"); res.json(result.rows); }
  catch (err) { console.error("❌", err.message); res.status(500).json({ error: err.message }); }
});
app.post("/api/rattrapages", async (req, res) => {
  try {
    const { matiere, date } = req.body;
    console.log("📥 rattrapage:", matiere, date);
    const result = await pool.query("INSERT INTO rattrapages (matiere, date) VALUES ($1, $2) RETURNING *", [matiere, date]);
    res.json(result.rows[0]);
  } catch (err) { console.error("❌", err.message); res.status(500).json({ error: err.message }); }
});
app.put("/api/rattrapages/:id", async (req, res) => {
  try {
    const { matiere, date } = req.body;
    const result = await pool.query("UPDATE rattrapages SET matiere=$1, date=$2 WHERE id=$3 RETURNING *", [matiere, date, req.params.id]);
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});
app.delete("/api/rattrapages/:id", async (req, res) => {
  try { await pool.query("DELETE FROM rattrapages WHERE id=$1", [req.params.id]); res.json({ success: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.listen(4000, () => { console.log("🚀 Server running on http://localhost:4000"); });