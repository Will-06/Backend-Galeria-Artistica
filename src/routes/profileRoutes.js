// src/routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const ProfileController = require('../controllers/profileController');
const { authenticate } = require('../middleware/auth');
const { validateProfile } = require('../middleware/validate');
const { uploadAvatar } = require('../middleware/upload');

// Aplicar autenticación a todas las rutas de perfil
router.use(authenticate);

router.post('/',
  uploadAvatar,
  validateProfile,
  ProfileController.createOrUpdate
);

router.get('/', ProfileController.getProfile);

module.exports = router;