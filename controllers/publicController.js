// controllers/publicController.js

const getActivities = (req, res) => {
    // Data dummy kegiatan (mengikuti struktur tabel KEGIATAN di PRD)
    const activitiesData = [
        {
            id: 1,
            nama: "Malam Keakraban SATUASA",
            deskripsi: "Acara penyambutan anggota baru dan perkenalan pengurus.",
            tanggal: "2026-11-15",
            waktu: "18:00",
            lokasi: "Aula Utama Kampus",
            status: "Mendatang"
        },
        {
            id: 2,
            nama: "Workshop Web Development",
            deskripsi: "Pelatihan dasar React dan Express untuk anggota.",
            tanggal: "2026-10-10",
            waktu: "09:00",
            lokasi: "Lab Komputer",
            status: "Selesai"
        }
    ];


    res.status(200).json({
        status: "success",
        data: activitiesData
    });
};

const getMembers = (req, res) => {
    const membersData = [
        {
            id: 1,
            nama: "Budi Santoso",
            divisi: "Kaderisasi",
            jabatan: "Ketua Divisi",
            status_publikasi: true
        },
        {
            id: 2,
            nama: "Siti Aminah",
            divisi: "Humas",
            jabatan: "Anggota",
            status_publikasi: true
        }
    ];

    res.status(200).json({
        status: "success",
        data: membersData
    });
};

module.exports = {
    getActivities,
    getMembers
};