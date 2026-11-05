const express = require('express');
const router = express.Router();
const pool = require('../config/db'); // Panggil koneksi database yang tadi
const verifyToken = require('../middleware/authMiddleware');

// GET: Mengambil semua data anggota dari database PostgreSQL
router.get('/', verifyToken, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM anggota');
        res.status(200).json({
            status: "success",
            message: "Berhasil mengambil data anggota dari database",
            total_data: result.rows.length,
            data: result.rows
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            status: "error",
            message: "Terjadi kesalahan pada server *database*"
        });
    }
});

module.exports = router;