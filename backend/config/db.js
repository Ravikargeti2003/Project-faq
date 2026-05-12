const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");

async function connectDB() {
  return open({
    filename: path.join(__dirname, "../database/faq.db"),
    driver: sqlite3.Database,
  });
}

module.exports = connectDB;