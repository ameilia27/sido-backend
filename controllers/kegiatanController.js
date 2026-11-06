const pool = require('../config/db'); // Sesuaikan dengan path database-mu

// CREATE: Menambah kegiatan baru
exports.createKegiatan = async (req, res) => {
    const { nama, deskripsi, tanggal, waktu, lokasi, foto_url, status, is_public } = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO kegiatan (nama, deskripsi, tanggal, waktu, lokasi, foto_url, status, is_public, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW()) RETURNING *",
            [nama, deskripsi, tanggal, waktu, lokasi, foto_url, status, is_public]
        );
        res.status(201).json({ message: "Kegiatan berhasil ditambahkan", data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal menambah kegiatan" });
    }
};

// READ: Menampilkan semua kegiatan
exports.getAllKegiatan = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM kegiatan ORDER BY id ASC");
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengambil data kegiatan" });
    }
};

// UPDATE: Mengubah data kegiatan
exports.updateKegiatan = async (req, res) => {
    const { id } = req.params;
    const { nama, deskripsi, tanggal, waktu, lokasi, foto_url, status, is_public } = req.body;
    try {
        const result = await pool.query(
            "UPDATE kegiatan SET nama=$1, deskripsi=$2, tanggal=$3, waktu=$4, lokasi=$5, foto_url=$6, status=$7, is_public=$8, updated_at=NOW() WHERE id=$9 RETURNING *",
            [nama, deskripsi, tanggal, waktu, lokasi, foto_url, status, is_public, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ message: "Kegiatan tidak ditemukan" });
        res.status(200).json({ message: "Kegiatan berhasil diperbarui", data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal memperbarui kegiatan" });
    }
};

// DELETE: Menghapus kegiatan
exports.deleteKegiatan = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("DELETE FROM kegiatan WHERE id=$1 RETURNING *", [id]);
        if (result.rows.length === 0) return res.status(404).json({ message: "Kegiatan tidak ditemukan" });
        res.status(200).json({ message: "Kegiatan berhasil dihapus" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal menghapus kegiatan" });
    }
};