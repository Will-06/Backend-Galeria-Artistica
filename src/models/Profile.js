// src/models/Profile.js
const pool = require('../config/database');

class Profile {
  static async create(userId, displayName, avatar = 'default-avatar.png') {
    const [result] = await pool.execute(
      'INSERT INTO profiles (user_id, display_name, avatar) VALUES (?, ?, ?)',
      [userId, displayName, avatar]
    );
    return result.insertId;
  }

  static async findByUserId(userId) {
    const [rows] = await pool.execute(
      `SELECT p.*, u.email 
       FROM profiles p 
       JOIN users u ON p.user_id = u.id 
       WHERE p.user_id = ?`,
      [userId]
    );
    return rows[0];
  }

  static async update(userId, displayName, avatar) {
    const updates = [];
    const values = [];

    if (displayName) {
      updates.push('display_name = ?');
      values.push(displayName);
    }

    if (avatar) {
      updates.push('avatar = ?');
      values.push(avatar);
    }

    if (updates.length === 0) {
      return 0;
    }

    values.push(userId);
    
    const [result] = await pool.execute(
      `UPDATE profiles SET ${updates.join(', ')} WHERE user_id = ?`,
      values
    );
    return result.affectedRows;
  }
}

module.exports = Profile;