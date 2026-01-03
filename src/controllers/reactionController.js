// src/controllers/reactionController.js
const Reaction = require('../models/Reaction');

class ReactionController {
  static async react(req, res) {
    try {
      const { paintingId } = req.params;
      const { type } = req.body;
      const userId = req.user.id;

      // Validar tipo de reacción
      const validTypes = ['like', 'dislike', 'love'];
      if (!validTypes.includes(type)) {
        return res.status(400).json({ error: 'Tipo de reacción inválido' });
      }

      // Crear o actualizar reacción
      const result = await Reaction.createOrUpdate(userId, paintingId, type);
      
      res.json({
        message: `Reacción ${type} ${result === 'updated' ? 'actualizada' : 'añadida'} exitosamente`,
        reactionType: type
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al registrar reacción' });
    }
  }

  static async remove(req, res) {
    try {
      const { paintingId } = req.params;
      const userId = req.user.id;

      const affectedRows = await Reaction.remove(userId, paintingId);
      
      if (affectedRows === 0) {
        return res.status(404).json({ error: 'Reacción no encontrada' });
      }

      res.json({ message: 'Reacción eliminada exitosamente' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al eliminar reacción' });
    }
  }

  static async getUserReaction(req, res) {
    try {
      const { paintingId } = req.params;
      const userId = req.user.id;

      const reaction = await Reaction.getUserReaction(userId, paintingId);
      
      res.json({ reaction: reaction ? reaction.type : null });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al obtener reacción' });
    }
  }
}

module.exports = ReactionController;