// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Mendaftarkan endpoint POST untuk login
router.post('/login', adminController.loginAdmin);

module.exports = router;