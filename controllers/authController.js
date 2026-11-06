const pool = require('../config/db'); // Pastikan path ini mengarah ke file koneksi databasemu
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Endpoint Register (Untuk mengisi database secara aman)
exports.register = async (req, res) => {
    const { nama, username, email, password } = req.body;
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const newUser = await pool.query(
            "INSERT INTO admin (nama, username, email, password_hash) VALUES ($1, $2, $3, $4) RETURNING id, nama, username, email",
            [nama, username, email, hashedPassword]
        );
        res.status(201).json({ message: "Admin berhasil didaftarkan!", user: newUser.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Server Error" });
    }
};

// Endpoint Login (Ini yang akan dipakai oleh Frontend)
exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await pool.query("SELECT * FROM admin WHERE username = $1", [username]);
        if (user.rows.length === 0) return res.status(401).json({ message: "Username tidak ditemukan!" });

        const validPassword = await bcrypt.compare(password, user.rows[0].password_hash);
        if (!validPassword) return res.status(401).json({ message: "Password salah!" });

        // Membuat Token JWT
        const token = jwt.sign(
            { id: user.rows[0].id, username: user.rows[0].username }, 
            process.env.JWT_SECRET || 'rahasia_satuasa_123', 
            { expiresIn: '1h' }
        );
        
        res.json({ message: "Login sukses!", token });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Server Error" });
    }
};

//logout
exports.logout = (req, res) => {
    res.json({ message: "Logout berhasil!." });
};

exports.updateAccount = async (req, res) => {
    // ID admin didapatkan otomatis dari token yang divalidasi oleh satpam (middleware)
    const adminId = req.user.id; 
    const { nama, username, email, password } = req.body;

    try {
        if (password) {
            // Jika password ikut diubah, enkripsi password barunya
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            
            await pool.query(
                "UPDATE admin SET nama = $1, username = $2, email = $3, password_hash = $4 WHERE id = $5",
                [nama, username, email, hashedPassword, adminId]
            );
        } else {
            // Jika password dikosongkan (tidak diubah)
            await pool.query(
                "UPDATE admin SET nama = $1, username = $2, email = $3 WHERE id = $4",
                [nama, username, email, adminId]
            );
        }
        res.status(200).json({ message: "Pengaturan akun dan password berhasil diperbarui!" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server" });
    }
};