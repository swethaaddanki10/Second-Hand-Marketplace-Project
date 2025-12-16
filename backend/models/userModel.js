const pool = require('../config/db');

const User = {
// In your User model
 async create({ name, email, password, role, verificationId, expertise }) {
    const [result] = await pool.execute(
        'INSERT INTO users (name, email, password, role, verification_id, expertise) VALUES (?, ?, ?, ?, ?, ?)',
        [name, email, password, role, verificationId, expertise || null]
    );
    return result.insertId;
},
  async findByEmail(email) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }
};

module.exports = User;