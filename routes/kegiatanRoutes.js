const express = require('express');
const router = express.Router();
const kegiatanController = require('../controllers/kegiatanController');
const verifyToken = require('../middleware/authMiddleware'); 

router.post('/', verifyToken, kegiatanController.createKegiatan);
router.get('/', verifyToken, kegiatanController.getAllKegiatan);
router.put('/:id', verifyToken, kegiatanController.updateKegiatan);
router.delete('/:id', verifyToken, kegiatanController.deleteKegiatan);

module.exports = router;