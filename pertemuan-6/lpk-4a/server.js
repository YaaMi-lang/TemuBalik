
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware untuk membaca JSON
app.use(express.json());


// =====================================
// DATA SEMENTARA (IN-MEMORY)
// =====================================

let barang = [
    {
        id: 1,
        nama: "Dompet Kulit Hitam",
        jenis: "hilang",
        kategori: "Aksesori",
        lokasi: "Area Perpustakaan",
        tanggal: "2026-12-01",
        deskripsi: "Dompet kulit hitam berisi kartu mahasiswa.",
        kontak: "081234567890",
        status: "Belum ditemukan"
    },
    {
        id: 2,
        nama: "Headphone Wireless",
        jenis: "ditemukan",
        kategori: "Elektronik",
        lokasi: "Laboratorium Komputer",
        tanggal: "2026-12-02",
        deskripsi: "Headphone berwarna putih ditemukan di meja komputer.",
        kontak: "081234567891",
        status: "Menunggu pemilik"
    }
];

let nextId = 3;


// =====================================
// GET SEMUA BARANG
// =====================================

app.get("/api/barang", (req, res) => {
    res.json({
        sukses: true,
        jumlah: barang.length,
        data: barang
    });
});


// =====================================
// GET BARANG BERDASARKAN ID
// =====================================

app.get("/api/barang/:id", (req, res) => {
    const id = Number(req.params.id);

    const dataBarang = barang.find(
        item => item.id === id
    );

    if (!dataBarang) {
        return res.status(404).json({
            sukses: false,
            pesan: "Barang tidak ditemukan"
        });
    }

    res.json({
        sukses: true,
        data: dataBarang
    });
});


// =====================================
// POST - TAMBAH BARANG
// =====================================

app.post("/api/barang", (req, res) => {
    const {
        nama,
        jenis,
        kategori,
        lokasi,
        tanggal,
        deskripsi,
        kontak
    } = req.body;

    if (
        !nama ||
        !jenis ||
        !kategori ||
        !lokasi ||
        !tanggal ||
        !deskripsi ||
        !kontak
    ) {
        return res.status(400).json({
            sukses: false,
            pesan: "Semua informasi barang wajib diisi"
        });
    }

    if (!["hilang", "ditemukan"].includes(jenis)) {
        return res.status(400).json({
            sukses: false,
            pesan: "Jenis laporan harus hilang atau ditemukan"
        });
    }

    const barangBaru = {
        id: nextId++,
        nama,
        jenis,
        kategori,
        lokasi,
        tanggal,
        deskripsi,
        kontak,
        status: jenis === "hilang"
            ? "Belum ditemukan"
            : "Menunggu pemilik"
    };

    barang.push(barangBaru);

    res.status(201).json({
        sukses: true,
        pesan: "Laporan barang berhasil ditambahkan",
        data: barangBaru
    });
});


// =====================================
// PUT - UPDATE BARANG
// =====================================

app.put("/api/barang/:id", (req, res) => {
    const id = Number(req.params.id);

    const dataBarang = barang.find(
        item => item.id === id
    );

    if (!dataBarang) {
        return res.status(404).json({
            sukses: false,
            pesan: "Barang tidak ditemukan"
        });
    }

    const {
        nama,
        jenis,
        kategori,
        lokasi,
        tanggal,
        deskripsi,
        kontak,
        status
    } = req.body;

    if (
        jenis !== undefined &&
        !["hilang", "ditemukan"].includes(jenis)
    ) {
        return res.status(400).json({
            sukses: false,
            pesan: "Jenis laporan tidak valid"
        });
    }

    if (nama !== undefined) dataBarang.nama = nama;
    if (jenis !== undefined) dataBarang.jenis = jenis;
    if (kategori !== undefined) dataBarang.kategori = kategori;
    if (lokasi !== undefined) dataBarang.lokasi = lokasi;
    if (tanggal !== undefined) dataBarang.tanggal = tanggal;
    if (deskripsi !== undefined) dataBarang.deskripsi = deskripsi;
    if (kontak !== undefined) dataBarang.kontak = kontak;
    if (status !== undefined) dataBarang.status = status;

    res.json({
        sukses: true,
        pesan: "Laporan berhasil diperbarui",
        data: dataBarang
    });
});


// =====================================
// DELETE - HAPUS BARANG
// =====================================

app.delete("/api/barang/:id", (req, res) => {
    const id = Number(req.params.id);

    const dataBarang = barang.some(
        item => item.id === id
    );

    if (!dataBarang) {
        return res.status(404).json({
            sukses: false,
            pesan: "Barang tidak ditemukan"
        });
    }

    barang = barang.filter(
        item => item.id !== id
    );

    res.json({
        sukses: true,
        pesan: "Laporan barang berhasil dihapus"
    });
});


// =====================================
// MENJALANKAN SERVER
// =====================================

app.listen(PORT, () => {
    console.log(`TemuBalik API berjalan di http://localhost:${PORT}`);
});
