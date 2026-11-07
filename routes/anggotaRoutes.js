const express = require('express');
const router = express.Router();
const anggotaController = require('../controllers/anggotaController');
const verifyToken = require('../middleware/authMiddleware'); 

router.post('/', verifyToken, anggotaController.createAnggota);
router.get('/', verifyToken, anggotaController.getAllAnggota);
router.put('/:id', verifyToken, anggotaController.updateAnggota);
router.delete('/:id', verifyToken, anggotaController.deleteAnggota);

router.get('/search/nama', anggotaController.searchAnggota);
router.get('/:id', anggotaController.getAnggotaById);

module.exports = router;