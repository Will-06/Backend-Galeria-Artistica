// src/controllers/authController.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

class AuthController {
  static async register(req, res) {
    try {
      const { email, password } = req.body;

      // Verificar si el email ya existe
      const emailExists = await User.isEmailTaken(email);
      if (emailExists) {
        return res.status(400).json({ error: 'El email ya está registrado' });
      }

      // Crear usuario
      const userId = await User.create(email, password);
      
      res.status(201).json({
        message: 'Usuario registrado exitosamente',
        userId
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al registrar usuario' });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Buscar usuario
      const user = await User.findByEmail(email);
      if (!user) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      // Verificar contraseña
      const validPassword = await User.verifyPassword(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      // Generar token JWT
      const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      res.json({
        message: 'Login exitoso',
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role
        }
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al iniciar sesión' });
    }
  }

  static async getProfile(req, res) {
    try {
      const user = await User.findById(req.user.id);
      res.json({ user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al obtener perfil' });
    }
  }
}

module.exports = AuthController;