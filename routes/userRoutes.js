const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

// Endpoint terproteksi token JWT
router.get('/profile', authMiddleware, userController.getUserProfile);

module.exports = router;