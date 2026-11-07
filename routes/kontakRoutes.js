const express = require('express');
const router = express.Router();
const kontakController = require('../controllers/kontakController');
const  verifyToken  = require('../middleware/authMiddleware');

router.get('/', kontakController.getKontak); // Publik (Tanpa Token)
router.put('/', verifyToken, kontakController.updateKontak); // Admin (Butuh Token)

module.exports = router;