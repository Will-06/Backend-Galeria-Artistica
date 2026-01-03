// src/routes/paintingRoutes.js
const express = require('express');
const router = express.Router();
const PaintingController = require('../controllers/paintingController');
const { authenticate, isAdmin } = require('../middleware/auth');
const { uploadPainting } = require('../middleware/upload');

// Rutas públicas (solo autenticación)
router.get('/', authenticate, PaintingController.getAll);
router.get('/:id', authenticate, PaintingController.getOne);

// Rutas de admin (requieren autenticación y rol admin)
router.post('/',
  authenticate,
  isAdmin,
  uploadPainting,
  PaintingController.create
);

router.put('/:id',
  authenticate,
  isAdmin,
  PaintingController.update
);

router.delete('/:id',
  authenticate,
  isAdmin,
  PaintingController.delete
);

module.exports = router;