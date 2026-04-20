const pool = require("../db/pool");

const Registration = {
  async register(user_id, event_id) {
    const result = await pool.query(
      "INSERT INTO registrations (user_id, event_id) VALUES ($1, $2) RETURNING *",
      [user_id, event_id]
    );
    return result.rows[0];
  },

  async getUserRegistrations(user_id) {
    const result = await pool.query(
      `SELECT r.id, e.title, e.event_date, r.status
       FROM registrations r
       JOIN events e ON r.event_id = e.id
       WHERE r.user_id = $1`,
      [user_id]
    );
    return result.rows;
  },

  async cancel(id) {
    const result = await pool.query(
      "UPDATE registrations SET status='cancelled' WHERE id=$1 RETURNING *",
      [id]
    );
    return result.rows[0];
  },
};

module.exports = Registration;