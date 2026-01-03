// src/init.js
const pool = require('./config/database');
require('dotenv').config();

const initDatabase = async () => {
  try {
    // Crear base de datos si no existe
    await pool.execute(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    console.log('✅ Base de datos verificada/creada');

    // Usar la base de datos
    await pool.execute(`USE ${process.env.DB_NAME}`);

    // Crear tabla users
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'user') DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabla users creada');

    // Crear tabla profiles
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS profiles (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT UNIQUE NOT NULL,
        display_name VARCHAR(100) NOT NULL,
        avatar VARCHAR(255) DEFAULT 'default-avatar.png',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Tabla profiles creada');

    // Crear tabla paintings
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS paintings (
        id INT PRIMARY KEY AUTO_INCREMENT,
        image VARCHAR(255) NOT NULL,
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabla paintings creada');

    // Crear tabla reactions
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS reactions (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        painting_id INT NOT NULL,
        type ENUM('like', 'dislike', 'love') NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_user_painting (user_id, painting_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (painting_id) REFERENCES paintings(id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Tabla reactions creada');

    console.log('🎉 Base de datos inicializada correctamente');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al inicializar base de datos:', error);
    process.exit(1);
  }
};

initDatabase();