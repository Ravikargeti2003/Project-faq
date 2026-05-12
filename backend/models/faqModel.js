const connectDB = require("../config/db");

async function createFAQTable() {
  const db = await connectDB();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      status TEXT DEFAULT 'Pending',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log("FAQ Table Ready");
}

module.exports = createFAQTable;