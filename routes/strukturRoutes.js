const express = require('express');
const router = express.Router();
const strukturController = require('../controllers/strukturController');
const  verifyToken  = require('../middleware/authMiddleware');

router.get('/', strukturController.getAllStruktur); // Publik
router.post('/', verifyToken, strukturController.createStruktur); // Admin
router.put('/:id', verifyToken, strukturController.updateStruktur); // Admin
router.delete('/:id', verifyToken, strukturController.deleteStruktur); // Admin

module.exports = router;