// index.js
const express = require('express');
const path = require('path');
require('./config/db'); // Import konfigurasi database
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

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
const authRoutes = require('./routes/authRoutes');
const kegiatanRoutes = require('./routes/kegiatanRoutes');
const anggotaRoutes = require('./routes/anggotaRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const organisasiRoutes = require('./routes/organisasiRoutes');
const strukturRoutes = require('./routes/strukturRoutes');
const kontakRoutes = require('./routes/kontakRoutes');

// Daftarkan Routes
app.use('/api/admin', adminRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/kegiatan', kegiatanRoutes);
app.use('/api/anggota', anggotaRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/organisasi', organisasiRoutes);
app.use('/api/struktur', strukturRoutes);
app.use('/api/kontak', kontakRoutes);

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