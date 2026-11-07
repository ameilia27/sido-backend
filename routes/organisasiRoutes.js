const express = require('express');
const router = express.Router();
const organisasiController = require('../controllers/organisasiController');
const  verifyToken  = require('../middleware/authMiddleware');

router.get('/', organisasiController.getOrganisasi); // Publik (Tanpa Token)
router.put('/', verifyToken, organisasiController.updateOrganisasi); // Admin (Butuh Token)

module.exports = router;