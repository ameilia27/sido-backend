const multer = require('multer');
const path = require('path');

// Atur lokasi simpan dan nama file
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Pastikan folder 'uploads' sudah ada
    },
    filename: function (req, file, cb) {
        // Format nama: foto-waktu_sekarang.ekstensi (contoh: foto-16912345.jpg)
        cb(null, 'foto-' + Date.now() + path.extname(file.originalname));
    }
});

// Filter khusus gambar
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Hanya file gambar yang diperbolehkan!'), false);
    }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });

module.exports = upload;