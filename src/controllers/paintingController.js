// src/controllers/paintingController.js
const Painting = require('../models/Painting');
const Reaction = require('../models/Reaction');

class PaintingController {
  static async create(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'Se requiere una imagen' });
      }

      const { description } = req.body;
      const imagePath = `/uploads/paintings/${req.file.filename}`;

      const paintingId = await Painting.create(imagePath, description);
      
      res.status(201).json({
        message: 'Pintura creada exitosamente',
        paintingId,
        image: imagePath
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al crear pintura' });
    }
  }

  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const paintings = await Painting.findAll(page, limit);
      const total = await Painting.count();
      const totalPages = Math.ceil(total / limit);

      // Obtener reacción del usuario actual si está logueado
      if (req.user) {
        for (let painting of paintings) {
          const userReaction = await Reaction.getUserReaction(req.user.id, painting.id);
          painting.userReaction = userReaction ? userReaction.type : null;
        }
      }

      res.json({
        paintings,
        pagination: {
          page,
          limit,
          total,
          totalPages
        }
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al obtener pinturas' });
    }
  }

  static async getOne(req, res) {
    try {
      const { id } = req.params;
      const painting = await Painting.findById(id);

      if (!painting) {
        return res.status(404).json({ error: 'Pintura no encontrada' });
      }

      // Obtener reacción del usuario actual si está logueado
      if (req.user) {
        const userReaction = await Reaction.getUserReaction(req.user.id, id);
        painting.userReaction = userReaction ? userReaction.type : null;
      }

      // Obtener todas las reacciones de esta pintura
      const reactions = await Reaction.getPaintingReactions(id);
      painting.reactionsDetail = reactions;

      res.json({ painting });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al obtener pintura' });
    }
  }

  static async update(req, res) {
    try {
      const { id } = req.params;
      const { description } = req.body;

      const affectedRows = await Painting.update(id, description);
      
      if (affectedRows === 0) {
        return res.status(404).json({ error: 'Pintura no encontrada' });
      }

      res.json({ message: 'Pintura actualizada exitosamente' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al actualizar pintura' });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;

      const affectedRows = await Painting.delete(id);
      
      if (affectedRows === 0) {
        return res.status(404).json({ error: 'Pintura no encontrada' });
      }

      res.json({ message: 'Pintura eliminada exitosamente' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al eliminar pintura' });
    }
  }
}

module.exports = PaintingController;