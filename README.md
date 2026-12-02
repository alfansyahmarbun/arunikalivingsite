# PT Arunika Living — Website Company Profile

Website statis (HTML/CSS/JS), tanpa build tool. Buka `index.html` di browser, atau jalankan `npx serve` di folder ini.

## Struktur
- `index.html` Home · `about.html` · `services.html` · `portfolio.html` · `project.html?p=<id>` · `contact.html`
- `css/style.css` semua gaya (warna dan font ada di `:root`)
- `js/main.js` navigasi, animasi scroll, filter portfolio, form → WhatsApp
- `js/projects.js` data proyek (tambah proyek di sini, lalu tambah kartu di `index.html` dan `portfolio.html`)

## Yang masih placeholder
- Foto proyek, foto studio, foto tim (cari tulisan "Foto ...")
- Nomor WhatsApp `6281234567890`, email, alamat, jam operasional
- Cerita perusahaan, FAQ, testimoni, angka di Home
- Embed Google Maps di `contact.html`
- Form kontak: sementara membuka WhatsApp; hubungkan ke email via Formspree/EmailJS atau backend

## Deploy
Netlify Drop, Vercel, atau GitHub Pages. Seluruh folder ini yang di-upload.

## Kalau klien ingin kelola konten sendiri
Pindah ke Laravel + Filament (admin untuk proyek, kategori, testimoni, pesan masuk). Struktur halaman dan CSS di sini bisa dipakai ulang sebagai Blade template.
