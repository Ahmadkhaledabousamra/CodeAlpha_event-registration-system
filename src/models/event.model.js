const pool = require("../db/pool");

const Event = {
  async create(title, description, event_date) {
    const result = await pool.query(
      "INSERT INTO events (title, description, event_date) VALUES ($1, $2, $3) RETURNING *",
      [title, description, event_date]
    );
    return result.rows[0];
  },

  async getAll() {
    const result = await pool.query("SELECT * FROM events ORDER BY event_date ASC");
    return result.rows;
  },

  async getById(id) {
    const result = await pool.query("SELECT * FROM events WHERE id=$1", [id]);
    return result.rows[0];
  },
};

module.exports = Event;