// index.js
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Import Routes
const adminRoutes = require('./routes/adminRoutes');

// Daftarkan Routes
app.use('/api/admin', adminRoutes);

// Jalankan Server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});