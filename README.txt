================================================
 STECYMC OFFICIAL WEBSITE — PANDUAN SETUP
================================================

ISI PAKET:
- index.html            -> halaman utama (sudah full redesign tema manga oren+putih+hitam)
- favicon.svg / .ico     -> ikon tab browser
- assets/                -> icon-192.png, icon-512.png, apple-touch-icon.png
- site.webmanifest       -> metadata PWA/ikon
- robots.txt             -> izin akses mesin pencari
- sitemap.xml            -> peta situs untuk Search Console
- .htaccess              -> header keamanan (khusus hosting Apache)

------------------------------------------------
1) CARA UPLOAD
------------------------------------------------
Upload SEMUA file & folder di dalam paket ini ke root folder hosting
(public_html atau folder domain stecymcofficial.web.id), sejajar dengan
index.html lama. Timpa (replace) file lama.

------------------------------------------------
2) SETUP GOOGLE SEARCH CONSOLE
------------------------------------------------
a. Buka https://search.google.com/search-console
b. Tambahkan properti "URL prefix": https://stecymcofficial.web.id/
c. Pilih metode verifikasi "HTML tag"
d. Google akan memberi kode seperti:
      <meta name="google-site-verification" content="XXXXXXXXXXXXXXXX" />
e. Buka index.html, cari baris:
      <meta name="google-site-verification" content="GANTI_DENGAN_KODE_VERIFIKASI_ANDA" />
   Ganti "GANTI_DENGAN_KODE_VERIFIKASI_ANDA" dengan kode dari Google (huruf di dalam content="...").
f. Upload ulang index.html, lalu klik "Verify" di Search Console.
g. Setelah terverifikasi, buka menu "Sitemaps" di Search Console,
   lalu submit: sitemap.xml

------------------------------------------------
3) KEAMANAN YANG SUDAH DITAMBAHKAN
------------------------------------------------
- Content-Security-Policy (CSP): membatasi sumber gambar/font/script yang
  boleh dimuat, supaya tidak mudah disusupi script asing.
- rel="noopener noreferrer" di semua tombol link keluar (mencegah tab
  tujuan mengambil alih tab asal / "tabnabbing").
- Semua ikon tombol sekarang inline SVG (bukan gambar dari banyak domain
  pihak ketiga), jadi lebih sedikit celah & lebih cepat.
- .htaccess menambahkan header keamanan di level server: X-Frame-Options
  (anti clickjacking), X-Content-Type-Options, Referrer-Policy,
  Strict-Transport-Security, dan mem-block folder listing + file
  tersembunyi (.env, .git, dst).
- CATATAN: Header di .htaccess hanya aktif jika hosting kamu berbasis
  Apache dan mod_headers diaktifkan. Kalau hosting pakai Nginx/CDN lain,
  header yang sama perlu disetel lewat panel hosting/CDN tersebut.
- Pastikan SSL/HTTPS aktif di domain (biasanya tersedia gratis via
  Let's Encrypt dari panel hosting), lalu aktifkan baris "Paksa HTTPS"
  di .htaccess (hapus tanda # di 3 baris paling bawah).

------------------------------------------------
4) KONTEN YANG DITAMBAHKAN
------------------------------------------------
Halaman sekarang punya 3 slide yang bisa di-swipe halus (geser jari di
HP atau klik tab/​dot di bawah):
  - LINKS    -> tombol-tombol link seperti sebelumnya, gaya komik
  - PROFILE  -> ringkasan singkat siapa @stecymc
  - ARTIKEL  -> 3 kartu artikel ringan tentang profil & StecyMaster

Semua teks di bagian PROFILE & ARTIKEL sengaja ditulis umum (tidak ada
data pribadi sensitif seperti nama asli, alamat, nomor pribadi) supaya
aman tapi tetap membantu mesin pencari mengenali identitas publikmu.
Kamu bebas edit teksnya langsung di index.html (cari <section
aria-label="Profile"> dan <section aria-label="Artikel">).

------------------------------------------------
5) GANTI LOGO / GAMBAR
------------------------------------------------
Logo utama masih memakai link lama:
  https://files.catbox.moe/5td0cu.png
Kalau mau ganti, cari tag <img class="badge" ...> di index.html dan
ganti src-nya. Disarankan upload logo ke folder assets/ sendiri di
hosting supaya tidak bergantung pada catbox.moe (link pihak ketiga bisa
sewaktu-waktu hilang).

================================================
Selesai. Tinggal upload & isi kode verifikasi Search Console.
================================================

------------------------------------------------
6) UPDATE PENTING (perbaikan bug)
------------------------------------------------
Versi sebelumnya punya bug: Content-Security-Policy yang terlalu ketat
(script-src 'self') diam-diam MEMBLOKIR script carousel yang ditulis
inline di dalam index.html. Akibatnya tombol tab "PROFILE" dan "ARTIKEL"
tidak merespons sama sekali saat diklik/di-tap — itu sebabnya artikel
terlihat "tidak ada".

Sudah diperbaiki dengan cara yang lebih benar (bukan melemahkan CSP):
semua kode carousel dipindah ke file terpisah **script.js** dan
dipanggil lewat <script src="script.js"></script>. CSP tetap ketat
(script-src 'self', tanpa 'unsafe-inline') tapi sekarang beneran
berjalan karena file JS-nya dianggap "same-origin", bukan inline.

Pastikan file script.js ikut ter-upload ke hosting, sejajar dengan
index.html — tanpa file ini carousel tidak akan berfungsi.

Tambahan di update ini:
- Artikel diperbanyak jadi 6 artikel + 4 FAQ (dengan FAQPage schema
  supaya berpotensi tampil sebagai rich snippet di hasil pencarian
  Google).
- Icon tombol link sekarang pakai warna khas masing-masing layanan
  (Gmail merah, YouTube merah, WhatsApp hijau, donate pink) supaya
  lebih gampang dikenali, bukan ikon polos satu warna semua.
- File verifikasi Google (googled52e64657b626327.html) yang sudah kamu
  pasang sebelumnya ikut dibawa ke paket ini — tidak perlu setup ulang.


------------------------------------------------
7) UPDATE v2 (redesign UI + konten resmi)
------------------------------------------------
- File baru: style.css, data.js. Tema baru biru-kuning, card berbingkai tegas.
- ISI SUBSCRIBER & VIDEO: buka data.js, isi "subscribers" dan tempel link
  video di "videos" (thumbnail otomatis dari YouTube). Upload ulang data.js.
- Verifikasi Google: file googled52e64657b626327.html tetap dipakai.
- SEO: title, H1, JSON-LD (Person, WebSite, SoftwareApplication, FAQPage)
  memakai nama Stecy MC / @stecymc / StecyMC / ZacoLauncher / StecyMaster.
  Setelah upload, di Search Console klik "Request indexing" untuk URL utama.

Catatan verifikasi Google: verifikasi memakai FILE googled52e64657b626327.html (sudah cukup). Tag meta placeholder sudah dihapus.
