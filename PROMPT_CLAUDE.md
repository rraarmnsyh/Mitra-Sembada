# Prompt Claude — Redesign Website PT Mitra Sembada Express

Salin seluruh prompt di bawah ini ke Claude bersama folder/ZIP proyek website.

---

## PROMPT

Anda adalah Senior UI/UX Designer sekaligus Front-End Engineer yang berpengalaman membangun website corporate untuk perusahaan logistik, transportasi, dan B2B. Tugas Anda adalah melakukan **audit, redesign visual, dan implementasi langsung pada source code** website PT Mitra Sembada Express agar terlihat jauh lebih profesional, modern, elegan, terpercaya, dan mudah digunakan.

### 1. Konteks proyek

Website ini adalah website perusahaan jasa logistik dan penyewaan truk. Target pengunjungnya adalah pemilik bisnis, perusahaan manufaktur, retail, FMCG, konstruksi, e-commerce, dan calon pelanggan yang membutuhkan armada atau pengiriman barang.

Proyek yang diberikan menggunakan HTML, CSS, JavaScript vanilla, Tailwind CSS yang sudah dikompilasi, dan aset gambar lokal. Pelajari struktur proyek terlebih dahulu. File utama yang perlu diperiksa antara lain:

- `index.html`
- `style.css`
- `in.css`
- `polish.css` (jika tersedia)
- `tentang.css` dan `tentang.js`
- `main.js`
- `hero.js`
- `fx.js`
- folder `assets/`

Jangan mengubah proyek menjadi React, Next.js, Vue, atau framework lain. Jangan menambahkan build process atau dependency besar jika tidak benar-benar diperlukan. Website harus tetap dapat dijalankan menggunakan struktur proyek yang ada.

### 2. Arah desain yang wajib diikuti

Gunakan konsep **Clean Modern Industrial / Premium Corporate Logistics**.

Karakter visual yang ingin dicapai:

- Profesional dan kredibel seperti website perusahaan logistik B2B yang mapan.
- Modern, bersih, terstruktur, elegan, dan tidak terlihat seperti template generik.
- Memiliki kesan perusahaan transportasi yang serius dan dapat dipercaya.
- Foto armada dan aktivitas operasional menjadi bukti visual, bukan sekadar dekorasi.
- Desain harus terasa lapang, tidak terlalu ramai, tetapi juga tidak kosong.

Gunakan identitas warna yang sudah ada dan rapikan konsistensinya:

- Navy utama: `#102B49` atau mendekati warna navy pada logo.
- Oranye aksen: `#E85B16` atau oranye brand yang sudah ada.
- Putih: `#FFFFFF`.
- Abu-abu latar: `#F5F7FA`.
- Abu-abu teks sekunder: `#64748B`.

Navy harus menjadi warna identitas utama. Oranye hanya digunakan untuk CTA, highlight, indikator aktif, dan detail penting. Hindari penggunaan oranye secara berlebihan.

Gunakan font yang konsisten dan mudah dibaca. Pertahankan Archivo bila hasilnya baik, atau gunakan Manrope/Inter bila memang lebih cocok. Jangan mencampur terlalu banyak jenis font.

### 3. Audit dan perbaiki bagian-bagian berikut

#### A. Header dan navigasi

- Buat header lebih rapi dengan tinggi yang proporsional dan alignment logo/menu yang sejajar.
- Pastikan logo tajam, proporsional, dan tidak terlalu kecil.
- Atur jarak antarmenu secara konsisten.
- Bedakan state hover dan active secara elegan, misalnya menggunakan underline tipis atau perubahan warna.
- Tombol “Minta Penawaran” harus terlihat sebagai CTA utama, tetapi jangan terlalu besar atau terlalu mencolok.
- Header harus tetap nyaman digunakan pada desktop, tablet, dan mobile.
- Pastikan hamburger menu berfungsi, dapat ditutup setelah menu dipilih, dan memiliki state aksesibilitas yang benar.

#### B. Hero section — prioritas tertinggi

Hero adalah bagian yang paling menentukan kesan pertama. Desain sebelumnya terlalu ramai karena background jalan saat senja, lingkaran dekoratif yang besar, gambar truk yang terasa seperti tempelan, serta komposisi yang terlalu bergantung pada tinggi viewport.

Buat ulang hero dengan pendekatan:

- Layout dua kolom: headline dan CTA di kiri, foto/visual truk di kanan.
- Gunakan background putih atau abu-abu sangat muda dengan aksen navy dan oranye.
- Hilangkan background jalan/senja yang terlalu dekoratif.
- Gunakan gambar truk secara proporsional dengan ruang kosong yang cukup.
- Jika memakai gambar cutout, pastikan tidak terlihat seperti objek yang ditempel sembarangan. Gunakan shadow yang sangat lembut dan elemen latar yang minimal.
- Utamakan aset armada lokal yang tersedia agar lebih autentik. Jangan mengganti foto armada asli dengan gambar stok generik tanpa alasan kuat.
- Headline harus kuat, mudah dipahami dalam sekali baca, dan tidak terlalu panjang.
- Deskripsi cukup 1–2 kalimat yang menjelaskan layanan dan manfaatnya.
- CTA utama harus jelas, misalnya “Konsultasi & Minta Penawaran”.
- Nomor telepon/WhatsApp harus mudah ditemukan sebagai jalur kontak alternatif.
- Hilangkan nomor slider vertikal dan panah yang tidak membantu. Jika slider tetap dipakai, gunakan indikator kecil yang sederhana dan tetap accessible.
- Pastikan hero tidak memotong gambar atau membuat teks bertumpuk pada ukuran layar yang berbeda.

Gunakan headline yang menjelaskan layanan secara langsung. Contoh arah copywriting (silakan poles tanpa mengubah maksud):

“Solusi Sewa Truk & Pengiriman Logistik untuk Bisnis Anda”

Contoh deskripsi:

“Dari kebutuhan armada harian hingga distribusi rutin, kami membantu menyiapkan solusi angkutan sesuai rute, jenis muatan, dan jadwal bisnis Anda.”

Jangan membuat klaim yang tidak didukung data, misalnya jumlah armada, jumlah klien, cakupan seluruh Indonesia, sertifikasi, atau pengalaman puluhan tahun.

#### C. Kartu keunggulan

- Rapikan kartu keunggulan agar memiliki tinggi, padding, dan alignment yang konsisten.
- Gunakan border tipis dan shadow lembut.
- Ikon harus berasal dari satu gaya visual yang konsisten.
- Teks singkat, spesifik, mudah dipindai, dan tidak terlalu kecil.
- Hindari efek hover yang mengubah seluruh kartu menjadi terlalu gelap atau terlalu ramai.

#### D. Tentang perusahaan

- Buat tampilan lebih editorial dan profesional.
- Susun profil, visi, dan misi agar mudah dibaca.
- Pastikan tab Profil/Visi/Misi benar-benar berfungsi, termasuk keyboard accessibility dan atribut ARIA.
- Gunakan foto operasional yang relevan dan jangan mengarang dokumentasi perusahaan.
- Hindari klaim berlebihan atau kata-kata pemasaran yang tidak bisa diverifikasi.

#### E. Layanan

- Tampilkan tiga layanan utama dengan visual yang konsisten.
- Foto memiliki rasio dan tinggi yang seragam.
- Judul layanan ringkas dan deskripsi tidak bertele-tele.
- Tombol “Selengkapnya” harus berfungsi dengan baik dan memiliki state yang jelas.

#### F. Katalog armada

- Buat katalog lebih mudah dipindai dan terlihat premium.
- Foto setiap unit ditampilkan dengan ukuran dan latar yang konsisten.
- Filter kategori harus tetap berfungsi.
- Panel detail unit harus tetap ter-update ketika unit dipilih.
- Pertahankan informasi kapasitas dan dimensi yang sudah tersedia. Jangan menebak atau mengubah spesifikasi teknis.
- Pada mobile, pastikan panel detail tidak menyulitkan pengguna dan tidak menyebabkan layout melebar.

#### G. Keunggulan, alur kerja, cakupan rute, galeri, FAQ, formulir, dan footer

- Samakan sistem spacing, radius, tipografi, border, dan warna di seluruh section.
- Alur kerja harus jelas dan mudah dipahami oleh calon pelanggan.
- Ganti singkatan teknis seperti “POD” dengan istilah yang lebih mudah dimengerti pelanggan umum, kecuali dijelaskan.
- Cakupan rute harus menjelaskan bahwa ilustrasi adalah skema, bukan peta pelacakan real-time.
- Galeri harus konsisten, responsif, dan ketika gambar dibuka, modal/lightbox dapat ditutup dengan tombol, klik area luar, dan tombol Escape.
- FAQ harus nyaman dibaca dan tidak penuh dekorasi.
- Formulir penawaran harus memiliki label jelas, state focus yang terlihat, validasi sederhana, dan tetap mengirim isi formulir ke WhatsApp seperti fungsi saat ini.
- Jangan menghapus alamat, nomor telepon, email, tautan, atau data operasional yang sudah ada.
- Footer harus lebih rapi dan memudahkan pengunjung menemukan kontak perusahaan.

### 4. Responsive design

Periksa dan perbaiki minimal pada ukuran berikut:

- Desktop besar: 1440px atau 1600px.
- Laptop: 1280px.
- Tablet: 768px.
- Mobile: 390px dan 360px.

Pastikan:

- Tidak ada horizontal overflow.
- Headline tidak terlalu besar atau terpotong.
- Foto tidak gepeng dan tidak terpotong secara tidak sengaja.
- Tombol tetap mudah disentuh.
- Kartu tidak terlalu sempit.
- Navigasi mobile tidak menutupi konten secara permanen.
- Urutan konten mobile masuk akal.

### 5. Kualitas implementasi dan performa

- Pelajari JavaScript yang sudah ada sebelum mengubahnya.
- **Pertahankan seluruh fungsi yang sudah berjalan**, termasuk slider hero bila dipertahankan, menu mobile, scroll progress, filter armada, pilihan detail armada, formulir WhatsApp, galeri/lightbox, FAQ, tab tentang perusahaan, dan navigasi anchor.
- Jangan menghapus event listener atau fungsi hanya demi menyederhanakan kode.
- Periksa aturan CSS duplikat dan selector yang saling menimpa. Rapikan secara bertahap tanpa memutus komponen yang sudah berjalan.
- Gunakan animasi secukupnya. Hindari parallax, tilt, atau efek berlebihan yang tidak menambah pengalaman pengguna.
- Hormati `prefers-reduced-motion`.
- Optimalkan gambar: gunakan `loading="lazy"` untuk gambar di bawah fold, tetapi jangan lazy-load gambar hero utama.
- Tambahkan `width`/`height` atau `aspect-ratio` jika sesuai agar layout tidak bergeser saat gambar dimuat.
- Pastikan tombol dan link memiliki focus state yang terlihat.
- Pastikan HTML semantik, alt text gambar relevan, dan heading terstruktur.
- Jangan memasukkan data rahasia, API key, atau token.
- Jangan menambahkan library baru untuk hal yang bisa dilakukan dengan CSS/JavaScript yang sudah ada.

### 6. Aturan konten dan akurasi

Gunakan konten yang sudah ada pada proyek sebagai sumber utama. Pertahankan:

- Nama PT Mitra Sembada Express.
- Nomor kontak, email, dan alamat yang sudah tercantum.
- Layanan, kategori armada, kapasitas, dimensi, dan jenis durasi sewa yang sudah ada.
- Informasi wilayah/rute yang telah dicantumkan.

Dilarang mengarang:

- Jumlah armada atau jumlah pengiriman.
- Jumlah klien atau nama klien.
- Sertifikasi atau penghargaan.
- Lama pengalaman perusahaan.
- Jaminan waktu pengiriman yang tidak tertulis.
- Cakupan wilayah yang belum dikonfirmasi.

Jika ada konten yang terasa kurang kuat, perbaiki gaya bahasanya tanpa mengubah fakta.

### 7. Cara kerja dan output yang diminta

Lakukan pekerjaan secara langsung pada source code, bukan hanya memberi saran.

Tahapan:

1. Audit seluruh file yang relevan dan pahami interaksi yang sudah ada.
2. Identifikasi komponen yang perlu diperbaiki dan potensi konflik CSS/JavaScript.
3. Buat sistem visual yang konsisten untuk warna, tipografi, spacing, border, radius, dan tombol.
4. Implementasikan redesign, mulai dari header dan hero, lalu seluruh section.
5. Uji tampilan dan fungsi pada desktop, tablet, dan mobile.
6. Periksa console error, link, navigasi, filter armada, form WhatsApp, dan lightbox.
7. Bersihkan CSS/JavaScript yang benar-benar tidak digunakan, tetapi jangan menghapus kode yang masih diperlukan.

Output akhir:

- Source code final yang siap dijalankan.
- Semua aset lokal tetap terhubung dengan benar.
- Daftar file yang diubah.
- Ringkasan perbaikan utama.
- Catatan jika ada bagian yang tidak bisa diverifikasi atau memerlukan foto/data asli tambahan.
- Jangan hanya memberikan mockup atau potongan kode. Terapkan perubahan pada file proyek.

**Standar keberhasilan:** website harus terasa seperti website resmi perusahaan logistik B2B yang matang dan terpercaya, bukan landing page template yang penuh dekorasi. Prioritaskan kejelasan informasi, kepercayaan, konsistensi, performa, dan kemudahan calon pelanggan untuk meminta penawaran.

---
