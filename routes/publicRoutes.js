// routes/publicRoutes.js
const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');

// Mendaftarkan endpoint GET untuk daftar kegiatan publik
router.get('/activities', publicController.getActivities);

// endpoint GET daftar anggota
router.get('/members', publicController.getMembers);

// endpoint GET kontak
router.get('/contact', publicController.getContact);

module.exports = router;