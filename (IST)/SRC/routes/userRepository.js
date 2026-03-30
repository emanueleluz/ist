const db = require("../config/db");

async function createUser(name, email, password) {
  return db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password]
  );
}

async function findByEmail(email) {
  return db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
}

module.exports = { createUser, findByEmail };