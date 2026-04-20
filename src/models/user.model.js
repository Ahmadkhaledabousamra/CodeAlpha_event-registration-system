const pool = require("../db/pool");

const User = {
  async create(name, email) {
    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );
    return result.rows[0];
  },

  async getAll() {
    const result = await pool.query("SELECT * FROM users");
    return result.rows;
  },
};

module.exports = User;