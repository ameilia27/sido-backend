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

// --- CRUD KEGIATAN ---

// Menambahi kegiatan baru (POST) dengan validasi
const createActivity = (req, res) => {
    const { nama, tanggal } = req.body;

    // Cek apakah nama atau tanggal kosong
    if (!nama || !tanggal) {
        return res.status(400).json({
            status: "fail",
            message: "Validasi gagal: Nama kegiatan dan tanggal wajib diisi!"
        });
    }

    // Jika lengkap, lanjut (Mock)
    res.status(201).json({
        status: "success",
        message: `Kegiatan '${nama}' berhasil ditambahkan (Mock)`
    });
};

// Mengedit kegiatan berdasarkan ID (PUT)
const updateActivity = (req, res) => {
    const { id } = req.params; // Mengambil ID dari URL
    res.status(200).json({
        status: "success",
        message: `Kegiatan dengan ID ${id} berhasil diperbarui (Mock)`
    });
};

// Menghapus kegiatan berdasarkan ID (DELETE)
const deleteActivity = (req, res) => {
    const { id } = req.params; // Mengambil ID dari URL
    res.status(200).json({
        status: "success",
        message: `Kegiatan dengan ID ${id} berhasil dihapus (Mock)`
    });
};
// --- CRUD ANGGOTA ---

const createMember = (req, res) => {
    res.status(201).json({
        status: "success",
        message: "Data anggota berhasil ditambahkan (Mock)"
    });
};

const updateMember = (req, res) => {
    const { id } = req.params;
    res.status(200).json({
        status: "success",
        message: `Data anggota dengan ID ${id} berhasil diperbarui (Mock)`
    });
};

const deleteMember = (req, res) => {
    const { id } = req.params;
    res.status(200).json({
        status: "success",
        message: `Data anggota dengan ID ${id} berhasil dihapus (Mock)`
    });
};

// --- UPDATE ORGANISASI ---
const updateOrganization = (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Data profil organisasi berhasil diperbarui (Mock)"
    });
};

const logoutAdmin = (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Logout berhasil (Mock)"
    });
};

const getAdminMembers = (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Menampilkan semua anggota untuk dashboard admin (Mock)"
    });
};

const updateContact = (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Data kontak berhasil diperbarui (Mock)"
    });
};

module.exports = {
    loginAdmin,
    createActivity,
    updateActivity,
    deleteActivity,
    createMember,
    updateMember,
    deleteMember,
    updateOrganization,
    logoutAdmin,
    getAdminMembers,
    updateContact
};