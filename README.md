# Catalogify

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

Template dashboard katalog elektronik statis dengan navigasi katalog, pencarian, bookmark, perbandingan spesifikasi, quotation, cek garansi demo, dan rekomendasi produk.

![Preview Catalogify](docs/screenshot.png)

## Demo

[Buka website](https://laluarifta.github.io/katalog_elektronik_catalogify/)

## Fitur

- Dashboard katalog responsif untuk desktop, tablet, dan mobile.
- Filter kategori dan pencarian produk.
- Detail produk, bookmark, perbandingan spesifikasi, dan quotation.
- Tampilan harga IDR/USD.
- Cek garansi dan technical support bersifat demo frontend; belum terhubung backend.
- GitHub Pages tanpa server.

## Struktur

```text
.
├── index.html
├── assets/
│   ├── css/
│   └── js/
├── tests/
├── docs/screenshot.png
├── package.json
└── README.md
```

## Menjalankan lokal

Instal Node.js dan Python 3. CSS hasil build disertakan untuk hosting statis.

```bash
npm install
npm run build
npm run dev
```

Buka URL server lokal yang ditampilkan terminal. Untuk pemeriksaan:

```bash
npm test
npm run build
```

## Batasan demo

Data produk, harga, stok, profil, promo, garansi, dan percakapan merupakan contoh desain, bukan penawaran atau layanan resmi. Template ini tidak memiliki autentikasi, pembayaran, database, atau koneksi layanan garansi. State sesi di browser tidak disinkronkan ke server.

Font, ikon, dan avatar pihak ketiga dapat membutuhkan internet. Ganti aset dan data contoh dengan aset berizin serta informasi bisnis Anda sebelum dipakai sebagai katalog resmi.

## Publikasi

Situs dapat dihosting sebagai file statis. Untuk GitHub Pages, pilih **Settings → Pages → Deploy from a branch → main → / (root)**. Semua path aset relatif agar bisa digunakan di subfolder repository.

## Preview

`docs/screenshot.png` adalah gambar preview yang diberikan pemilik proyek; tampilan responsif menyesuaikan ukuran layar.
