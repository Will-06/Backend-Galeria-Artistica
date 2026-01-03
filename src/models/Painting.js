// src/models/Painting.js
const pool = require('../config/database');

class Painting {
  static async create(image, description) {
    const [result] = await pool.execute(
      'INSERT INTO paintings (image, description) VALUES (?, ?)',
      [image, description]
    );
    return result.insertId;
  }

  static async findAll(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    const [rows] = await pool.execute(
      `SELECT p.*, 
        COUNT(DISTINCT r.id) as total_reactions,
        SUM(CASE WHEN r.type = 'like' THEN 1 ELSE 0 END) as likes,
        SUM(CASE WHEN r.type = 'dislike' THEN 1 ELSE 0 END) as dislikes,
        SUM(CASE WHEN r.type = 'love' THEN 1 ELSE 0 END) as loves
       FROM paintings p
       LEFT JOIN reactions r ON p.id = r.painting_id
       GROUP BY p.id
       ORDER BY p.created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      `SELECT p.*, 
        COUNT(DISTINCT r.id) as total_reactions,
        SUM(CASE WHEN r.type = 'like' THEN 1 ELSE 0 END) as likes,
        SUM(CASE WHEN r.type = 'dislike' THEN 1 ELSE 0 END) as dislikes,
        SUM(CASE WHEN r.type = 'love' THEN 1 ELSE 0 END) as loves
       FROM paintings p
       LEFT JOIN reactions r ON p.id = r.painting_id
       WHERE p.id = ?
       GROUP BY p.id`,
      [id]
    );
    return rows[0];
  }

  static async update(id, description) {
    const [result] = await pool.execute(
      'UPDATE paintings SET description = ? WHERE id = ?',
      [description, id]
    );
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await pool.execute(
      'DELETE FROM paintings WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }

  static async count() {
    const [rows] = await pool.execute('SELECT COUNT(*) as total FROM paintings');
    return rows[0].total;
  }
}

module.exports = Painting;