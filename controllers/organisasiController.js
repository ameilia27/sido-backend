const pool = require('../config/db');

// GET (PUBLIK): Melihat profil organisasi
exports.getOrganisasi = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM organisasi LIMIT 1");
        if (result.rows.length === 0) return res.status(404).json({ message: "Data organisasi belum ada" });
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengambil data organisasi" });
    }
};

// PUT (ADMIN): Mengubah profil organisasi (Diasumsikan ID selalu 1)
exports.updateOrganisasi = async (req, res) => {
    const { nama, logo_url, deskripsi, sejarah, visi, misi, tahun_berdiri, foto_utama_url } = req.body;
    try {
        const result = await pool.query(
            `UPDATE organisasi 
             SET nama = $1, logo_url = $2, deskripsi = $3, sejarah = $4, visi = $5, misi = $6, tahun_berdiri = $7, foto_utama_url = $8, updated_at = CURRENT_TIMESTAMP
             WHERE id = 1 RETURNING *`,
            [nama, logo_url, deskripsi, sejarah, visi, misi, tahun_berdiri, foto_utama_url]
        );
        if (result.rows.length === 0) return res.status(404).json({ message: "Data organisasi tidak ditemukan" });
        res.status(200).json({ message: "Organisasi berhasil diupdate", data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengupdate data organisasi" });
    }
};