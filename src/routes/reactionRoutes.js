// src/routes/reactionRoutes.js
const express = require('express');
const router = express.Router();
const ReactionController = require('../controllers/reactionController');
const { authenticate } = require('../middleware/auth');

// Aplicar autenticación a todas las rutas de reacciones
router.use(authenticate);

router.post('/:paintingId', ReactionController.react);
router.delete('/:paintingId', ReactionController.remove);
router.get('/:paintingId', ReactionController.getUserReaction);

module.exports = router;