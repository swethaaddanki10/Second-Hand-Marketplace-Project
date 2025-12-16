const pool = require('../config/db');

const Product = {
    async create({ name, description, price, phone, images, sellerId, category }) {
        const [result] = await pool.execute(
            'INSERT INTO products (name, description, price, phone, images, seller_id, category, verified) VALUES (?, ?, ?, ?, ?, ?, ?, FALSE)',
            [name, description, price, phone, JSON.stringify(images), sellerId, category]
        );
        return result.insertId;
    },

  async getAll() {
    const [rows] = await pool.execute('SELECT * FROM products');
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  }
};

module.exports = Product;