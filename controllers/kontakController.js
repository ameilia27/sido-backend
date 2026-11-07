const pool = require('../config/db');

// GET (PUBLIK): Melihat data kontak
exports.getKontak = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM kontak LIMIT 1");
        if (result.rows.length === 0) return res.status(404).json({ message: "Data kontak belum ada" });
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengambil data kontak" });
    }
};

// PUT (ADMIN): Mengubah data kontak 
exports.updateKontak = async (req, res) => {
    const { alamat, email_resmi, whatsapp_resmi, instagram_url, tiktok_url, youtube_url, google_maps_url } = req.body;
    try {
        const result = await pool.query(
            `UPDATE kontak 
             SET alamat = $1, email_resmi = $2, whatsapp_resmi = $3, instagram_url = $4, tiktok_url = $5, youtube_url = $6, google_maps_url = $7, updated_at = CURRENT_TIMESTAMP
             WHERE id = 1 RETURNING *`,
            [alamat, email_resmi, whatsapp_resmi, instagram_url, tiktok_url, youtube_url, google_maps_url]
        );
        if (result.rows.length === 0) return res.status(404).json({ message: "Data kontak tidak ditemukan" });
        res.status(200).json({ message: "Data kontak berhasil diupdate", data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengupdate data kontak" });
    }
};