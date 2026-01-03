// src/controllers/profileController.js
const Profile = require('../models/Profile');

class ProfileController {
  static async createOrUpdate(req, res) {
    try {
      const userId = req.user.id;
      const { display_name } = req.body;
      const avatar = req.file ? `/uploads/avatars/${req.file.filename}` : null;

      // Verificar si ya existe perfil
      const existingProfile = await Profile.findByUserId(userId);
      
      if (existingProfile) {
        // Actualizar perfil existente
        await Profile.update(userId, display_name, avatar);
        return res.json({ message: 'Perfil actualizado exitosamente' });
      } else {
        // Crear nuevo perfil
        const profileId = await Profile.create(
          userId, 
          display_name, 
          avatar || 'default-avatar.png'
        );
        return res.status(201).json({
          message: 'Perfil creado exitosamente',
          profileId
        });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al guardar perfil' });
    }
  }

  static async getProfile(req, res) {
    try {
      const profile = await Profile.findByUserId(req.user.id);
      if (!profile) {
        return res.status(404).json({ error: 'Perfil no encontrado' });
      }
      res.json({ profile });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al obtener perfil' });
    }
  }
}

module.exports = ProfileController;