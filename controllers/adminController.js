// controllers/adminController.js

const loginAdmin = (req, res) => {
    // Menangkap data yang dikirim dari Thunder Client
    const { username, password } = req.body;

    // Logika dummy login (PB-003)
    if (username === 'admin' && password === 'satuasa123') {
        res.status(200).json({
            status: "success",
            message: "Login berhasil",
            token: "dummy-token-12345"
        });
    } else {
        res.status(401).json({
            status: "error",
            message: "Username atau password salah"
        });
    }
};

module.exports = {
    loginAdmin
};