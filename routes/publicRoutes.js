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

//endpont GET detail publik
router.get('/activities/:id', publicController.getActivityById);
router.get('/members/:id', publicController.getMemberById);

module.exports = router;