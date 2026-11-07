const pool = require('../config/db');

// CREATE: Menambah anggota baru
exports.createAnggota = async (req, res) => {
    const { nama_lengkap, foto_url, jabatan, divisi, angkatan, status, deskripsi, sosial_publik, is_public } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO anggota 
            (nama_lengkap, foto_url, jabatan, divisi, angkatan, status, deskripsi, sosial_publik, is_public, created_at, updated_at) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW()) RETURNING *`,
            [nama_lengkap, foto_url, jabatan, divisi, angkatan, status, deskripsi, sosial_publik, is_public]
        );
        res.status(201).json({ message: "Anggota berhasil ditambahkan", data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal menambah anggota" });
    }
};

// READ: Menampilkan semua anggota
exports.getAllAnggota = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM anggota ORDER BY id ASC");
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengambil data anggota" });
    }
};

// UPDATE: Mengubah data anggota
exports.updateAnggota = async (req, res) => {
    const { id } = req.params;
    const { nama_lengkap, foto_url, jabatan, divisi, angkatan, status, deskripsi, sosial_publik, is_public } = req.body;
    try {
        const result = await pool.query(
            `UPDATE anggota SET 
            nama_lengkap=$1, foto_url=$2, jabatan=$3, divisi=$4, angkatan=$5, status=$6, deskripsi=$7, sosial_publik=$8, is_public=$9, updated_at=NOW() 
            WHERE id=$10 RETURNING *`,
            [nama_lengkap, foto_url, jabatan, divisi, angkatan, status, deskripsi, sosial_publik, is_public, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ message: "Anggota tidak ditemukan" });
        res.status(200).json({ message: "Anggota berhasil diperbarui", data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal memperbarui anggota" });
    }
};

// DELETE: Menghapus anggota
exports.deleteAnggota = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("DELETE FROM anggota WHERE id=$1 RETURNING *", [id]);
        if (result.rows.length === 0) return res.status(404).json({ message: "Anggota tidak ditemukan" });
        res.status(200).json({ message: "Anggota berhasil dihapus" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal menghapus anggota" });
    }
};

// PENCARIAN (PUBLIK): Mencari anggota berdasarkan nama
exports.searchAnggota = async (req, res) => {
    // Kita akan mengambil kata kunci dari URL query, misal: ?keyword=budi
    const { keyword } = req.query; 
    try {
        // ILIKE untuk pencarian fleksibel (huruf besar/kecil bebas)
        // is_public = true memastikan hanya anggota publik yang tampil
        const result = await pool.query(
            "SELECT * FROM anggota WHERE nama_lengkap ILIKE $1 AND is_public = true ORDER BY nama_lengkap ASC",
            [`%${keyword}%`]
        );
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mencari anggota" });
    }
};

// DETAIL PROFIL (PUBLIK): Menampilkan satu profil anggota berdasarkan ID
exports.getAnggotaById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            "SELECT * FROM anggota WHERE id = $1 AND is_public = true",
            [id]
        );
        if (result.rows.length === 0) return res.status(404).json({ message: "Profil anggota tidak ditemukan atau diprivat" });
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengambil detail profil" });
    }
};