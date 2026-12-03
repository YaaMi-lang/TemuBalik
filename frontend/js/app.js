
// =====================================
// TEMUBALIK - JAVASCRIPT
// =====================================

// DATA SEMENTARA BARANG
const daftarBarang = [
    {
        id: 1,
        nama: "Dompet Kulit Hitam",
        jenis: "hilang",
        kategori: "Aksesori",
        lokasi: "Area Perpustakaan",
        tanggal: "2026-12-01",
        deskripsi: "Dompet kulit hitam berisi kartu mahasiswa.",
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
        status: "Menunggu pemilik"
    },
    {
        id: 3,
        nama: "Kartu Mahasiswa",
        jenis: "hilang",
        kategori: "Dokumen",
        lokasi: "Area Kantin",
        tanggal: "2026-12-02",
        deskripsi: "Kartu mahasiswa dengan tempat kartu transparan.",
        status: "Belum ditemukan"
    },
    {
        id: 4,
        nama: "Jam Tangan",
        jenis: "ditemukan",
        kategori: "Aksesori",
        lokasi: "Area Parkir",
        tanggal: "2026-12-03",
        deskripsi: "Jam tangan berwarna silver ditemukan dekat parkiran.",
        status: "Selesai"
    },
    {
        id: 5,
        nama: "Flashdisk 32GB",
        jenis: "hilang",
        kategori: "Elektronik",
        lokasi: "Ruang Kelas TI",
        tanggal: "2026-12-03",
        deskripsi: "Flashdisk hitam berkapasitas 32GB.",
        status: "Belum ditemukan"
    },
    {
        id: 6,
        nama: "Buku Catatan",
        jenis: "ditemukan",
        kategori: "Lainnya",
        lokasi: "Ruang Baca",
        tanggal: "2026-12-03",
        deskripsi: "Buku catatan dengan sampul berwarna biru.",
        status: "Menunggu pemilik"
    }
];


// MENGAMBIL ELEMEN HTML
const reportList = document.getElementById("report-list");
const searchInput = document.getElementById("search-input");
const filterJenis = document.getElementById("filter-jenis");

const totalLaporan = document.getElementById("total-laporan");
const totalHilang = document.getElementById("total-hilang");
const totalTemuan = document.getElementById("total-temuan");
const totalSelesai = document.getElementById("total-selesai");

const categoryButtons = document.querySelectorAll(".category-card");


// FORMAT TANGGAL
function formatTanggal(tanggal) {
    return new Date(tanggal + "T00:00:00").toLocaleDateString(
        "id-ID",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}


// MENAMPILKAN STATISTIK
function tampilkanStatistik() {
    totalLaporan.textContent = daftarBarang.length;

    totalHilang.textContent = daftarBarang.filter(
        barang => barang.jenis === "hilang"
    ).length;

    totalTemuan.textContent = daftarBarang.filter(
        barang => barang.jenis === "ditemukan"
    ).length;

    totalSelesai.textContent = daftarBarang.filter(
        barang => barang.status === "Selesai"
    ).length;
}


// MEMBUAT KARTU BARANG
function buatKartuBarang(barang) {
    const jenisLabel = barang.jenis === "hilang"
        ? "Barang Hilang"
        : "Barang Temuan";

    const jenisClass = barang.jenis === "hilang"
        ? "status-lost"
        : "status-found";

    const statusClass = barang.status === "Selesai"
        ? "status-complete"
        : "status-pending";

    return `
        <article class="report-card">
            <div class="report-card-top">
                <span class="report-type ${jenisClass}">
                    ${jenisLabel}
                </span>

                <span class="report-category">
                    ${barang.kategori}
                </span>
            </div>

            <div class="report-card-body">
                <h3>${barang.nama}</h3>

                <p class="report-description">
                    ${barang.deskripsi}
                </p>

                <div class="report-info">
                    <span>Lokasi: ${barang.lokasi}</span>
                    <span>${formatTanggal(barang.tanggal)}</span>
                </div>
            </div>

            <div class="report-card-bottom">
                <span class="report-status ${statusClass}">
                    ${barang.status}
                </span>

                <span class="report-id">
                    #TB-${String(barang.id).padStart(3, "0")}
                </span>
            </div>
        </article>
    `;
}


// MENAMPILKAN DAFTAR BARANG
function tampilkanBarang(data) {
    if (data.length === 0) {
        reportList.innerHTML = `
            <div class="empty-state">
                <h3>Barang tidak ditemukan</h3>
                <p>Coba gunakan kata kunci atau filter lainnya.</p>
            </div>
        `;
        return;
    }

    reportList.innerHTML = data
        .map(barang => buatKartuBarang(barang))
        .join("");
}


// FILTER DAN PENCARIAN
function filterBarang() {
    const kataKunci = searchInput.value.toLowerCase().trim();
    const jenisDipilih = filterJenis.value;

    const dataFilter = daftarBarang.filter(barang => {
        const cocokNama = barang.nama
            .toLowerCase()
            .includes(kataKunci);

        const cocokJenis = jenisDipilih === ""
            || barang.jenis === jenisDipilih;

        const cocokKategori = kategoriAktif === ""
            || barang.kategori === kategoriAktif;

        return cocokNama && cocokJenis && cocokKategori;
    });

    tampilkanBarang(dataFilter);
}


// FILTER KATEGORI
let kategoriAktif = "";

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        const kategori = button.dataset.category;

        if (kategoriAktif === kategori) {
            kategoriAktif = "";
        } else {
            kategoriAktif = kategori;
        }

        categoryButtons.forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.category === kategoriAktif
            );
        });

        filterBarang();

        document.getElementById("laporan").scrollIntoView({
            behavior: "smooth"
        });
    });
});


// EVENT PENCARIAN
searchInput.addEventListener("input", filterBarang);


// EVENT FILTER JENIS
filterJenis.addEventListener("change", filterBarang);


// MENJALANKAN APLIKASI
tampilkanStatistik();
tampilkanBarang(daftarBarang);
