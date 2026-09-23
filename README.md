# Portofolio — Yessy Shafitri

Landing page portofolio statis (HTML, CSS, JavaScript murni — tanpa framework/build step),
terinspirasi dari isi situs Wix kamu, dengan tema visual "jaringan/PCB" yang sesuai minat
kamu di bidang jaringan komputer, plus animasi saat scroll.

## Struktur file

```
portfolio/
├── index.html        # semua konten & struktur halaman
├── css/style.css      # desain visual
├── js/script.js       # animasi scroll, nav, canvas jaringan, form kontak
└── netlify.toml       # konfigurasi deploy Netlify
```

## Menjalankan di lokal

Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
npx serve .
```

## Sebelum deploy — hal yang sebaiknya kamu ganti

1. **Foto profil** — saat ini memakai placeholder inisial "YS". Ganti dengan foto asli:
   di `index.html`, cari `<div class="hero-photo-inner">` dan ganti isinya dengan
   `<img src="assets/foto.jpg" alt="Yessy Shafitri">`, lalu taruh file fotonya di folder `assets/`.
2. **Link LinkedIn & Twitter** — saat ini mengarah ke halaman umum (bukan profil Wix bawaan).
   Ganti `href` pada bagian `.contact-social` dan hero dengan link profil pribadimu.

## Deploy ke Netlify

**Cara termudah (drag & drop):**
1. Buka https://app.netlify.com/drop
2. Seret seluruh folder `portfolio` (atau isi foldernya) ke halaman tersebut.
3. Situs langsung live dalam beberapa detik, dengan URL `*.netlify.app`.

**Lewat Git (disarankan agar mudah update):**
1. Push folder ini ke repository GitHub/GitLab.
2. Di Netlify: **Add new site → Import an existing project**, hubungkan repo-nya.
3. Build command: kosongkan. Publish directory: `.` (root).
4. Klik **Deploy**.

**Lewat Netlify CLI:**
```bash
npm install -g netlify-cli
cd portfolio
netlify deploy --prod
```

## Form kontak

Form di bagian Kontak sudah disiapkan untuk **Netlify Forms** (atribut `data-netlify="true"`).
Setelah deploy ke Netlify, kiriman form akan otomatis muncul di dashboard Netlify → Forms,
tanpa perlu backend tambahan. Saat dibuka secara lokal (`file://`), form otomatis beralih ke
mode `mailto:` agar tetap bisa dites.

## Kustomisasi cepat

- Warna & font: semua diatur lewat CSS custom properties di bagian atas `css/style.css` (`:root`).
- Tambah/ubah projek: duplikasi blok `<article class="trace-item reveal">` di `index.html`.
- Animasi scroll: elemen dengan class `reveal` akan otomatis muncul saat masuk viewport
  (diatur di `js/script.js`, memakai `IntersectionObserver`).
