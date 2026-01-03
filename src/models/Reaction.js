// src/models/Reaction.js
const pool = require('../config/database');

class Reaction {
  static async createOrUpdate(userId, paintingId, type) {
    // Primero intentamos actualizar si existe
    const [updateResult] = await pool.execute(
      'UPDATE reactions SET type = ? WHERE user_id = ? AND painting_id = ?',
      [type, userId, paintingId]
    );

    // Si no existía, creamos una nueva
    if (updateResult.affectedRows === 0) {
      const [insertResult] = await pool.execute(
        'INSERT INTO reactions (user_id, painting_id, type) VALUES (?, ?, ?)',
        [userId, paintingId, type]
      );
      return insertResult.insertId;
    }

    return 'updated';
  }

  static async remove(userId, paintingId) {
    const [result] = await pool.execute(
      'DELETE FROM reactions WHERE user_id = ? AND painting_id = ?',
      [userId, paintingId]
    );
    return result.affectedRows;
  }

  static async getUserReaction(userId, paintingId) {
    const [rows] = await pool.execute(
      'SELECT type FROM reactions WHERE user_id = ? AND painting_id = ?',
      [userId, paintingId]
    );
    return rows[0];
  }

  static async getPaintingReactions(paintingId) {
    const [rows] = await pool.execute(
      `SELECT type, COUNT(*) as count 
       FROM reactions 
       WHERE painting_id = ? 
       GROUP BY type`,
      [paintingId]
    );
    return rows;
  }
}

module.exports = Reaction;