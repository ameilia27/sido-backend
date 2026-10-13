const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Endpoint untuk profil organisasi
app.get('/api/public/organization', (req, res) => {
    res.status(200).json({
        status: "success",
        data: {
            nama: "SATUASA",
            deskripsi: "Sistem Informasi Organisasi Mahasiswa Bersama Bergerak Berdampak",
            tahun_berdiri: 2026
        }
    });
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});