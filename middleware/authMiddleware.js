const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // Mengambil token dari header request
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer <token>"

    if (!token) {
        return res.status(401).json({ message: "Akses ditolak! Anda belum login (Token tidak ditemukan)." });
    }

    // Memverifikasi token
    jwt.verify(token, process.env.JWT_SECRET || 'rahasia_satuasa_123', (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: "Token tidak valid atau sudah kedaluwarsa!" });
        }
        req.user = decoded; // Simpan data user yang login
        next(); // Izinkan masuk ke endpoint tujuan
    });
};

module.exports = verifyToken;