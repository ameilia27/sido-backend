const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const  verifyToken  = require('../middleware/authMiddleware');

// Endpoint: POST /api/upload
// 'foto' adalah nama field yang harus diisi di Thunder Client / Frontend
router.post('/', verifyToken, upload.single('foto'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "Tidak ada file yang di-upload" });
        }
        // Mengembalikan URL lokal untuk disimpan ke database
        const fotoUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
        res.status(200).json({ 
            message: "Foto berhasil di-upload", 
            foto_url: fotoUrl 
        });
    } catch (err) {
        res.status(500).json({ error: "Gagal meng-upload foto" });
    }
});

module.exports = router;