# Portofolio Muhammad Fiqih Mu'azaidin

Web portofolio statis: **React + TypeScript + Vite**. Tema gelap/terang, dua bahasa (ID/EN), responsif, tanpa backend.

## 1. Menjalankan di komputer

Kebutuhan: **Node.js 18 atau lebih baru** (cek dengan `node -v`, unduh di https://nodejs.org).

```bash
# 1. masuk ke folder hasil ekstrak
cd fiqih-portfolio

# 2. pasang dependensi (cukup sekali)
npm install

# 3. jalankan mode pengembangan
npm run dev
```

Buka alamat yang muncul di terminal (biasanya http://localhost:5173). Setiap kamu menyimpan perubahan, halaman otomatis ter-refresh.

Perintah lain:

| Perintah          | Fungsi                                              |
| ----------------- | --------------------------------------------------- |
| `npm run build`   | Membuat versi produksi di folder `dist/`            |
| `npm run preview` | Mencoba hasil build secara lokal                    |

## 2. Mengubah isi web

**Semua teks ada di satu file: `src/data/content.ts`.** Di sana ada profil, skill, proyek, sertifikat, pengalaman, dan teks antarmuka. Setiap teks punya dua bahasa:

```ts
l("English text", "Teks Indonesia")
```

Yang paling sering diubah:

- **Link GitHub / LinkedIn / Credly dan email:** objek `profile`.
- **Tambah link repo atau demo proyek:** isi `repo: "https://github.com/..."` atau `demo: "https://..."` pada proyek di `projects`. Tombolnya muncul otomatis.
- **Tambah sertifikat:** taruh PDF di `public/certificates/`, buat gambar pratinjau dengan nama sama (`nama.jpg`), lalu tambah satu baris di `certs` dengan `file: "nama"`. Tanpa `file`, kartu akan mengarah ke Credly.
- **Ganti CV:** timpa `public/cv/CV_Muhammad_Fiqih_Muazaidin.pdf`.
- **Ganti foto:** timpa `public/avatar.jpg`.
- **Warna:** variabel di bagian atas `src/styles.css` (`--accent` adalah warna hijau utama).

## 3. Struktur folder

```
fiqih-portfolio/
├── public/
│   ├── avatar.jpg
│   ├── cv/                 # CV (PDF)
│   └── certificates/       # PDF sertifikat + gambar pratinjau (.jpg)
├── src/
│   ├── data/content.ts     # <- SEMUA ISI WEB
│   ├── components/Icons.tsx
│   ├── App.tsx             # susunan halaman
│   ├── hooks.ts            # bahasa, animasi, efek ketik
│   └── styles.css          # tema dan tampilan
├── index.html
└── vite.config.ts
```

## 4. Publikasi (gratis)

Jalankan `npm run build`, lalu unggah isi folder `dist/` ke salah satu:

- **Netlify:** drag-and-drop folder `dist` di https://app.netlify.com/drop
- **Vercel:** impor repo GitHub-mu, framework Vite terdeteksi otomatis.
- **GitHub Pages:** sudah ada workflow di `.github/workflows/deploy.yml`. Push ke branch `main`, lalu di repo buka *Settings → Pages → Source: GitHub Actions*.

## 5. Catatan penting

- Semua PDF di `public/` ikut terbit dan bisa diunduh siapa saja saat web dipublikasikan. Sertifikat UNESA memuat nomor sertifikat dan tanda tangan pejabat. Hapus berkas yang tidak ingin dipublikasikan, lalu hapus barisnya di `certs`.
- Nomor HP sengaja **tidak** ditampilkan di halaman. CV PDF-mu sendiri memuat kontak, jadi cek isinya sebelum publikasi.
- Hasil ujian AWS Certified AI Practitioner (memuat Candidate ID) sengaja tidak dimasukkan. Kartunya mengarah ke Credly.
- Link Credly di `profile.links.credly` kutulis persis seperti yang kamu kirim. Kalau tidak terbuka, coba `https://www.credly.com/users/m-fiqih/badges`.
