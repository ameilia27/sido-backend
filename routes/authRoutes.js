const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController'); // Sesuaikan path jika perlu
const verifyToken = require('../middleware/authMiddleware'); // Middleware untuk memverifikasi token

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.put('/update', verifyToken, authController.updateAccount); // Endpoint untuk update akun, hanya bisa diakses jika token valid

module.exports = router;