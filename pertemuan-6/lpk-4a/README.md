
# TemuBalik - REST API

## Deskripsi
TemuBalik merupakan aplikasi pelaporan barang hilang dan
barang ditemukan. Backend dikembangkan menggunakan Node.js
dan Express.js dengan penyimpanan data sementara (in-memory).

## Teknologi
- Node.js
- Express.js
- Nodemon
- Postman

## Instalasi

1. Masuk ke folder project.
2. Jalankan perintah:

   npm install

3. Jalankan server:

   npm run dev

## Alamat Server

http://localhost:3000

## Daftar Endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/barang | Mengambil semua barang |
| GET | /api/barang/:id | Mengambil barang berdasarkan ID |
| POST | /api/barang | Menambahkan barang |
| PUT | /api/barang/:id | Memperbarui barang |
| DELETE | /api/barang/:id | Menghapus barang |

## Pengujian API

Pengujian dilakukan menggunakan Postman.

1. GET semua barang - 200 OK
2. GET barang berdasarkan ID - 200 OK
3. POST tambah barang - 201 Created
4. PUT update barang - 200 OK
5. DELETE barang - 200 OK

## Catatan

Data masih menggunakan array in-memory sehingga
akan kembali ke data awal ketika server direstart.

Integrasi MongoDB akan dilakukan pada LKP 4B.
