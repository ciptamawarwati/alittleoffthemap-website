# Cara mengedit & meng-online-kan website A Little Off the Map

## Struktur folder
```
customized-itinerary-tour-website/
├─ website/                 ← SELURUH WEBSITE. Folder inilah yang di-upload ke Netlify.
│  ├─ index.html            ← Beranda
│  ├─ layanan.html          ← Layanan & Harga
│  ├─ contoh-itinerary.html ← Contoh Itinerary
│  ├─ tentang.html          ← Tentang Kami
│  ├─ faq.html              ← FAQ
│  ├─ kontak.html           ← Kontak (formulir)
│  ├─ terima-kasih.html     ← muncul setelah formulir dikirim via email
│  ├─ 404.html              ← muncul kalau alamat halaman salah
│  ├─ robots.txt            ← petunjuk untuk Google
│  ├─ css/style.css         ← semua tampilan (warna, font, jarak)
│  ├─ js/main.js            ← nomor WhatsApp, menu HP, formulir
│  └─ images/               ← taruh foto-fotomu di sini
├─ referensi/               ← screenshot referensi (tidak ikut online)
├─ CARA-EDIT.md             ← panduan ini (tidak ikut online)
└─ .claude/                 ← pengaturan pratinjau (tidak ikut online)
```

## Melihat hasilnya
Buka folder `website`, klik dua kali `index.html`. Setelah mengedit, simpan file lalu tekan F5.
Untuk melihat versi HP: tekan F12 di Chrome/Edge, lalu klik ikon ponsel di kiri atas panel.

## 1. Ganti nomor WhatsApp (sekali untuk semua tombol & formulir)
Buka `website/js/main.js`, ubah baris:
```js
whatsappNumber: "62XXXXXXXXXX",
```
Contoh: 0812-3456-7890 → `"6281234567890"` (pakai 62, tanpa 0 di depan, tanpa spasi/tanda).

## 2. Ganti teks
Buka file .html dengan editor teks (disarankan **VS Code**, gratis; Notepad juga bisa).
Cari teksnya dengan Ctrl+F, ubah, simpan. Jangan hapus tanda `<...>` di sekitarnya.

Semua yang wajib diisi ditulis dalam **[kurung siku]**, misalnya `Rp[HARGA]`, `[X]× revisi`,
`[Nama Pendiri]`, `[Contoh: ...]`.

**Catatan kuning** (`<p class="placeholder-note">…</p>`) ada di Beranda, Tentang, dan FAQ.
Hapus baris itu setelah isinya kamu ganti.

**Pastikan angka konsisten:** harga, revisi, DP, dan lama pengerjaan muncul di Beranda,
Layanan & Harga, dan FAQ.

## 3. Ganti gambar placeholder
1. Simpan foto ke folder `website/images/`, misalnya `bukchon.jpg`.
   Kecilkan dulu ke lebar ±1600 px (pakai squoosh.app) agar situs cepat di HP.
2. Cari placeholder-nya di file .html, contoh:
   ```html
   <div class="ph">Foto: suasana Bukchon Hanok Village<br>(potret, rasio 4:5)</div>
   ```
3. Ganti seluruh baris itu dengan:
   ```html
   <img src="images/bukchon.jpg" alt="Gang hanok di Bukchon saat pagi">
   ```
   Teks `alt` = deskripsi singkat foto (penting untuk aksesibilitas & Google).
   Foto otomatis dipotong rapi mengikuti bentuk kotaknya.

## 4. Ganti warna
Buka `website/css/style.css`, bagian paling atas (`:root`).
Misalnya `--celadon: #7FA99B;` diganti kode warna lain.

---

## ✅ Daftar cek sebelum online
- [ ] Nomor WhatsApp di `js/main.js` sudah diganti — lalu tes klik satu tombol WhatsApp.
- [ ] Tidak ada lagi teks dalam [kurung siku]. Cek cepat dengan perintah PowerShell ini
      (jalankan dari folder proyek; kalau tidak muncul apa-apa, berarti sudah bersih):
      ```powershell
      Select-String -Path .\website\*.html -Pattern '\[|XXXXXXXX' | Select-Object Filename, LineNumber, Line; Select-String -Path .\website\js\main.js -Pattern 'XXXXXXXX' | Select-Object Filename, LineNumber, Line
      ```
- [ ] Testimoni sudah diganti ulasan asli (atau bagiannya dihapus), catatan kuning dihapus.
- [ ] Cerita pendiri & profil partner sudah sesuai kenyataan, dan partner setuju profilnya dipublikasikan.
- [ ] Kotak foto sudah diganti foto sendiri (atau minimal foto utama di Beranda).
- [ ] Harga, revisi, DP, pembatalan sama di Beranda, Layanan & Harga, dan FAQ.

Situs tetap bisa online sebelum semua ini selesai, tapi pengunjung akan melihat placeholder-nya.

## 🚀 Online gratis di Netlify (pertama kali)
1. Buka **app.netlify.com** dan buat akun gratis (bisa daftar pakai email atau akun GitHub/Google).
2. Setelah masuk, buka **app.netlify.com/drop**.
3. Seret folder **`website`** (bukan folder proyek induknya) ke kotak di halaman itu.
4. Tunggu beberapa detik — kamu dapat link seperti `nama-acak-123.netlify.app`. Situs sudah online!
5. Ganti nama link: **Site configuration → Change site name**, misalnya `alittleoffthemap`
   → menjadi `alittleoffthemap.netlify.app` (kalau nama itu masih tersedia).

## ✉️ Mengaktifkan formulir email
1. Di dashboard situsmu, buka menu **Forms** → klik **Enable form detection**.
2. **Upload ulang** folder `website` (lihat bagian berikut) agar Netlify mendeteksi formulirnya.
3. Buka **Forms**, pastikan formulir `konsultasi` muncul.
4. Agar kiriman masuk ke email: **Site configuration → Notifications → Emails and webhooks →
   Form submission notifications → Add notification → Email notification**,
   isi email tujuan, pilih formulir `konsultasi`, simpan.
5. Tes: buka halaman Kontak di link Netlify-mu, isi formulir, tekan **Kirim via Email**.
   Harus muncul halaman "Terima kasih", dan kiriman tercatat di menu Forms.

Paket gratis Netlify: 100 kiriman formulir per bulan. Tombol email tidak berfungsi saat situs dibuka
dari file di komputer — itu normal, hanya berfungsi di link Netlify.

## 🔄 Memperbarui situs setelah mengedit
1. Edit file di folder `website`, cek di komputermu.
2. Di dashboard Netlify, buka situsmu → menu **Deploys**.
3. Seret folder `website` ke kotak bertuliskan "drag and drop your site output folder here".
4. Dalam beberapa detik, situs online sudah berisi versi terbaru (link tetap sama).

## 🌐 (Opsional) Pakai domain sendiri
Kalau kamu membeli domain (misalnya `alittleoffthemap.com`), hubungkan lewat
**Domain management → Add a domain** di Netlify dan ikuti petunjuknya. Sertifikat HTTPS gratis otomatis.
