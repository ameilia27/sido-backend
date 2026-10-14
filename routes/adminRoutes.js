// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Mendaftarkan endpoint POST untuk login
router.post('/login', adminController.loginAdmin);

// --- ROUTE CRUD KEGIATAN ---
router.post('/activities', adminController.createActivity);
router.put('/activities/:id', adminController.updateActivity);
router.delete('/activities/:id', adminController.deleteActivity);

module.exports = router;