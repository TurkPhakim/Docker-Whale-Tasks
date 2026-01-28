const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || "mysql",
  user: process.env.DB_USER || "appuser",
  password: process.env.DB_PASSWORD || "apppass",
  database: process.env.DB_NAME || "appdb",
};

// -----------------------------
// Utils
// -----------------------------
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isValidStatus(v) {
  return ["todo", "doing", "done"].includes(v);
}

function isValidPriority(v) {
  return ["low", "medium", "high"].includes(v);
}

// -----------------------------
// DB Init (Create table + Seed)
// -----------------------------
async function initDb() {
  const conn = await mysql.createConnection(dbConfig);

  // Create tasks table
  await conn.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      status ENUM('todo','doing','done') DEFAULT 'todo',
      priority ENUM('low','medium','high') DEFAULT 'medium',
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  // Seed sample data if empty
  const [rows] = await conn.query(`SELECT COUNT(*) as c FROM tasks`);
  if (rows[0].c === 0) {
    await conn.query(
      `INSERT INTO tasks (title, status, priority) VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?)`,
      [
        "🐳 Setup Docker Compose",
        "done",
        "high",
        "🐳 Build Whale Tasks CRUD API",
        "doing",
        "high",
        "🐳 Design Whale-themed UI",
        "todo",
        "medium",
      ],
    );
  }

  await conn.end();
}

async function initDbWithRetry(maxRetries = 20, delayMs = 1500) {
  for (let i = 1; i <= maxRetries; i++) {
    try {
      await initDb();
      console.log("✅ DB init done (tasks table ready)");
      return;
    } catch (e) {
      console.log(`⏳ DB not ready (try ${i}/${maxRetries}): ${e.message}`);
      await sleep(delayMs);
    }
  }
  console.log("❌ DB init failed after retries");
}

// -----------------------------
// Health
// -----------------------------
app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "backend", feature: "whale-tasks-crud" });
});

// -----------------------------
// Whale Tasks CRUD APIs
// -----------------------------

// READ all tasks
app.get("/api/tasks", async (req, res) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.query(`SELECT * FROM tasks ORDER BY id DESC`);
    await conn.end();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// READ one task
app.get("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ ok: false, error: "invalid id" });

  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.query(`SELECT * FROM tasks WHERE id = ?`, [id]);
    await conn.end();

    if (!rows.length)
      return res.status(404).json({ ok: false, error: "not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// CREATE task
app.post("/api/tasks", async (req, res) => {
  const { title, status = "todo", priority = "medium" } = req.body || {};

  if (!title || !String(title).trim()) {
    return res.status(400).json({ ok: false, error: "title is required" });
  }
  if (status && !isValidStatus(status)) {
    return res.status(400).json({ ok: false, error: "invalid status" });
  }
  if (priority && !isValidPriority(priority)) {
    return res.status(400).json({ ok: false, error: "invalid priority" });
  }

  try {
    const conn = await mysql.createConnection(dbConfig);
    const [result] = await conn.query(
      `INSERT INTO tasks (title, status, priority) VALUES (?, ?, ?)`,
      [String(title).trim(), status, priority],
    );
    const [rows] = await conn.query(`SELECT * FROM tasks WHERE id = ?`, [
      result.insertId,
    ]);
    await conn.end();
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// UPDATE task
app.put("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, status, priority } = req.body || {};

  if (!id) return res.status(400).json({ ok: false, error: "invalid id" });
  if (!title || !String(title).trim()) {
    return res.status(400).json({ ok: false, error: "title is required" });
  }
  if (status && !isValidStatus(status)) {
    return res.status(400).json({ ok: false, error: "invalid status" });
  }
  if (priority && !isValidPriority(priority)) {
    return res.status(400).json({ ok: false, error: "invalid priority" });
  }

  try {
    const conn = await mysql.createConnection(dbConfig);
    await conn.query(
      `UPDATE tasks SET title=?, status=?, priority=? WHERE id=?`,
      [String(title).trim(), status, priority, id],
    );
    const [rows] = await conn.query(`SELECT * FROM tasks WHERE id = ?`, [id]);
    await conn.end();

    if (!rows.length)
      return res.status(404).json({ ok: false, error: "not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// DELETE task
app.delete("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ ok: false, error: "invalid id" });

  try {
    const conn = await mysql.createConnection(dbConfig);
    const [result] = await conn.query(`DELETE FROM tasks WHERE id = ?`, [id]);
    await conn.end();

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, error: "not found" });
    }

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// -----------------------------
// Start server
// -----------------------------
app.listen(3000, async () => {
  console.log("Backend listening on port 3000");
  await initDbWithRetry();
});
