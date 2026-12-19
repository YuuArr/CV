# Portofolio Yudis Jalu Wicaksono

Website portofolio satu halaman: proyek IoT, embedded systems, jaringan, dan aplikasi berbasis AI.

Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa build step, sehingga bisa langsung dipasang di GitHub Pages.

## Menjalankan di komputer

Buka `index.html` di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
```

lalu buka http://localhost:8000.

## Struktur

- `index.html`: seluruh isi halaman
- `assets/css/style.css`: tampilan
- `assets/js/main.js`: menu HP, filter proyek, tombol salin email
- `assets/img/`: tangkapan layar proyek (diambil dari repo masing-masing proyek)

## Mengubah isi

Semua teks ada di `index.html`. Untuk menambah proyek, salin satu blok `<article class="card">` dan isi `data-cat` dengan `iot`, `aplikasi`, atau `riset`. Jangan lupa memperbarui angka di tombol filter.
