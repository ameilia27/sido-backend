const pool = require('../config/db');

// GET (PUBLIK): Melihat seluruh struktur pengurus berurutan
exports.getAllStruktur = async (req, res) => {
    try {
        // JOIN dengan tabel anggota untuk mendapatkan nama dan foto orangnya
        const result = await pool.query(`
            SELECT s.id, s.anggota_id, s.posisi, s.urutan, a.nama_lengkap, a.foto_url 
            FROM struktur_organisasi s
            JOIN anggota a ON s.anggota_id = a.id
            ORDER BY s.urutan ASC
        `);
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengambil data struktur organisasi" });
    }
};

// CREATE (ADMIN): Menambah pengurus baru ke dalam struktur
exports.createStruktur = async (req, res) => {
    const { anggota_id, posisi, urutan } = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO struktur_organisasi (anggota_id, posisi, urutan) VALUES ($1, $2, $3) RETURNING *",
            [anggota_id, posisi, urutan]
        );
        res.status(201).json({ message: "Pengurus berhasil ditambahkan", data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal menambahkan pengurus" });
    }
};

// UPDATE (ADMIN): Mengubah posisi atau urutan pengurus
exports.updateStruktur = async (req, res) => {
    const { id } = req.params;
    const { anggota_id, posisi, urutan } = req.body;
    try {
        const result = await pool.query(
            "UPDATE struktur_organisasi SET anggota_id = $1, posisi = $2, urutan = $3 WHERE id = $4 RETURNING *",
            [anggota_id, posisi, urutan, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ message: "Data pengurus tidak ditemukan" });
        res.status(200).json({ message: "Data pengurus berhasil diupdate", data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal mengupdate data pengurus" });
    }
};

// DELETE (ADMIN): Menghapus pengurus dari struktur (Tidak menghapus data anggotanya)
exports.deleteStruktur = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("DELETE FROM struktur_organisasi WHERE id = $1 RETURNING *", [id]);
        if (result.rows.length === 0) return res.status(404).json({ message: "Data pengurus tidak ditemukan" });
        res.status(200).json({ message: "Pengurus berhasil dihapus dari struktur" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Gagal menghapus pengurus" });
    }
};