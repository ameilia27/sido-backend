// index.js
const express = require('express');
require('./config/db'); // Import konfigurasi database
const app = express();
const port = 3000;

app.use(express.json());

// Endpoint health check
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: "success",
        message: "Server berjalan dengan baik (OK)"
    });
});

// Import Routes
const adminRoutes = require('./routes/adminRoutes');
const publicRoutes = require('./routes/publicRoutes');
const anggotaRoutes = require('./routes/anggotaRoutes');
const authRoutes = require('./routes/authRoutes');

// Daftarkan Routes
app.use('/api/admin', adminRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/anggota', anggotaRoutes);
app.use('/api/auth', authRoutes);

// --- ERROR HANDLING 404 ---
app.use((req, res, next) => {
    res.status(404).json({
        status: "error",
        message: "Endpoint tidak ditemukan. Cek kembali URL Anda!"
    });
});

// Jalankan Server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});