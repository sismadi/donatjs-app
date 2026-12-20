/* Konfigurasi aplikasi Perpustakaan (data saja; tanpa kode). Semua modul bersama di ../kit/ membaca berkas ini:
   appInfo = identitas, awalan localStorage, warna status, kop cetak, profil bawaan (script.js, beranda.js, cetak/).
   appModul = halaman daftar (crud.js): tb, judul, sub, cols ("#nama" = appHitung), alur (tombol Lanjut), anak (tab rincian).
   appHitung = kolom hitung (hitung.js): kali | kurang | jumlah | n.
   appCetak = dokumen cetak (cetak/cetak.js). appLaporan = laporan (laporan.js). appBeranda = landing dan dashboard (beranda.js, notif.js).
   menuData = menu dan rute (menu.js). Skema tabel ada di perpustakaan.data.js. */
var appInfo = {
  "nama": "Perpustakaan",
  "organisasi": "Perpustakaan Contoh",
  "deskripsi": "Aplikasi perpustakaan sederhana: koleksi buku, anggota, peminjaman beralur status, laporan, dan dashboard dari satu dataset.",
  "prefix": "perpus",
  "warna": {"Dipinjam":"#e0a100","Dikembalikan":"#2e9e5b"},
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": ["Jl. Contoh No. 2, Bandung", "Telp 022-0000-0001 | perpustakaan@example.com"]
  },
  "profil": {
    "nama": "Nama Pustakawan",
    "jabatan": "Pustakawan",
    "peran": "Administrator",
    "unit": "Perpustakaan Contoh",
    "email": "perpustakaan@example.com",
    "telepon": "0812-0000-0001",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kategori": {"tb":"kategori","judul":"Kategori","sub":"Kelompok koleksi buku"},
  "m_buku": {"tb":"buku","judul":"Buku","sub":"Koleksi buku dan stok eksemplar","cols":["kode","nama","pengarang","kategori_id","tahun","stok","status"]},
  "m_anggota": {"tb":"anggota","judul":"Anggota","sub":"Anggota perpustakaan"},
  "m_peminjaman": {"tb":"peminjaman","judul":"Peminjaman","sub":"Sirkulasi buku; daftar buku ada di tab","cols":["nomor","tgl","anggota_id","jatuh_tempo","#buku","denda","status"],"alur":["Dipinjam","Dikembalikan"],"anak":[{"tb":"peminjaman_item","cols":["buku_id","jumlah"]}]}
};

var appHitung = {
  "buku": {"tb":"peminjaman","t":"Buku","fmt":"angka","jumlah":{"tb":"peminjaman_item","kol":"jumlah"}}
};

var appCetak = {
  "bukti": {"judul":"Bukti Peminjaman","tb":"peminjaman","nomor":"nomor","tanggal":"tgl","meta":["anggota_id","jatuh_tempo"],"anak":{"tb":"peminjaman_item","cols":["buku_id","jumlah"]},"ringkas":["#buku","denda"],"ttd":[["Peminjam"],["Petugas Perpustakaan"]],"catatan":["Kembalikan buku paling lambat pada tanggal jatuh tempo.","Keterlambatan dan kerusakan buku dikenakan denda."]}
};

var appLaporan = {
  "rekap": {"judul":"Rekap Buku","sub":"Judul dan stok eksemplar per kategori","tb":"buku","per":"kategori_id","kolom":[["Judul"],["Stok","stok"]]},
  "bulanan": {"judul":"Peminjaman per Bulan","sub":"Peminjaman, buku, dan denda per bulan; chip memilih status","tb":"peminjaman","per":"tgl","pJudul":"Bulan","kolom":[["Peminjaman"],["Buku","#buku"],["Denda","denda"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Peminjaman",
  "tunggu": "Dipinjam",
  "tungguTeks": "belum kembali",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = perpustakaan). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "perpustakaan/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {"kelas":"v0","gen":"perpustakaan/1/scene","art":"buku","judul":"Perpustakaan","teks":"Kelola koleksi buku, anggota, dan peminjaman dari satu aplikasi.","tombol":[["Buka Dashboard","dashboard"],["Daftar Buku","m_buku-m_buku"]]},
    {"kelas":"v1","gen":"perpustakaan/2/scene","art":"calendar","pill":"Peminjaman","judul":"Dari dipinjam sampai kembali","teks":"Catat peminjaman dan pengembalian buku. Saat ini {tunggu} peminjaman belum kembali.","tombol":[["Peminjaman","m_peminjaman-m_peminjaman"],["Peminjaman per Bulan","lap-bulanan"]]},
    {"kelas":"v2","gen":"perpustakaan/3/scene","art":"laporan","pill":"Laporan","judul":"Laporan siap cetak","teks":"{buku} judul buku dalam {kategori} kategori, dengan {anggota} anggota terdaftar.","tombol":[["Rekap Buku","lap-rekap"],["Anggota","m_anggota-m_anggota"]]}
  ],
  "kpi": [
    {"nama":"Jumlah Judul","icon":"buku","tb":"buku"},
    {"nama":"Jumlah Anggota","icon":"person","tb":"anggota"},
    {"nama":"Jumlah Kategori","icon":"check","tb":"kategori"},
    {"nama":"Jumlah Peminjaman","icon":"calendar","tb":"peminjaman"}
  ],
  "kpi2": [
    {"nama":"Belum Kembali","icon":"bel","tunggu":1},
    {"nama":"Sudah Kembali","icon":"check","tb":"peminjaman","saring":{"status":"Dikembalikan"}},
    {"nama":"Buku Sedang Dipinjam","icon":"download","tb":"peminjaman","jumlah":"#buku","saring":{"status":"Dipinjam"}},
    {"nama":"Total Denda","icon":"koin","tb":"peminjaman","jumlah":"denda"}
  ],
  "bar": {"judul":"Stok Buku per Kategori (eksemplar)","tb":"buku","per":"kategori_id","jumlah":"stok","bagi":1,"satuan":"eksemplar"},
  "terbaru": {"tb":"peminjaman","tgl":"tgl","kolom":["tgl","nomor","anggota_id","#buku"]},
  "alur": {"judul":"Satu alur dari koleksi ke laporan","teks":"Setiap peminjaman dicatat sekali, lalu dipakai oleh bukti pinjam, laporan, dan dashboard.","langkah":[["Kategori dan Buku","Koleksi buku dan stok eksemplar."],["Anggota","Data anggota yang boleh meminjam."],["Peminjaman","Dipinjam lalu dikembalikan; buku ada di tab."],["Laporan","Rekap koleksi dan peminjaman per bulan."]]}
};

// Warna aksen per palet. laut = aksen asli aksen.js (navy, biru, emas, langit, hijau, indigo), maka kosong.
// Palet lain: biru dan navy ikut tema (--pColor, --pDarkColor) agar benda ilustrasi hero senada; emas, langit, hijau, indigo dipilih selaras dengan palet.
var appAksenPalet = {
  laut: {},
  hutan:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2c14e", langit: "#4fb3bf", hijau: "#9bd36a", indigo: "#5b6fc9" },
  senja:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#fcd34d", langit: "#38a3c4", hijau: "#5aa469", indigo: "#7c5cbf" },
  anggur: { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f4c95d", langit: "#5bb5d9", hijau: "#58b28a", indigo: "#6366d1" },
  batu:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2b544", langit: "#4fa3d1", hijau: "#4fa57a", indigo: "#6b73c9" },
  mawar:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f6c453", langit: "#4fb0c6", hijau: "#58b08a", indigo: "#7c6bd6" },
  emas:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f7d58b", langit: "#5fb3c9", hijau: "#6a9e5b", indigo: "#6b5b95" }
};
var appAksen = {
  // lapisan: false = tanpa lapisan gelap transparan di atas hero; bulat: false = tanpa bulatan transparan besar.
  // warna dasar hero mengikuti tema (appBeranda.tema.palet): --pColor ke --pDarkColor.
  ilustrasi: { benda: "aksen", latar: ["var(--pColor)", "var(--pDarkColor)"], lapisan: false, bulat: false, kilau: true },
  // latar dari gen.js: pada = "body" atau selector; gen = "b-xxx" (prop) atau "slug/varian/mode" (scene); daftar = bergilir per elemen
  latar: [
    // body: donut chart besar berputar pelan di kanan atas, dan satu kecil di kanan bawah
    { pada: "body", gen: "b-don", ukuran: 380, posisi: { kanan: -120, atas: -120 }, opasitas: 0.14, putar: 160 },
    { pada: "body", gen: "b-don", ukuran: 120, posisi: { kanan: "6%", bawah: "8%" }, opasitas: 0.14 },
    // hero: cincin donut chart di sudut kanan atas (depan: tampil di atas slide)
    { pada: ".lp-slider", gen: "b-don", ukuran: 230, posisi: { kanan: -70, atas: -70 }, opasitas: 0.4, depan: true },
    // kartu angka: bentuk bergilir per kartu
    { pada: ".card.aksen", gen: ["b-gra", "b-don", "b-pie"], ukuran: 40, posisi: { kanan: 14, bawah: 8 }, opasitas: 0.55 }
  ]
};
// pilih warna aksen sesuai palet aktif; palet tidak dikenal = aksen asli
appAksen.warna = appAksenPalet[appBeranda.tema.palet] || {};

var menuData = {
  "rute": { "beranda": "beranda/beranda/1", "dashboard": "beranda/dashboard/1", "profil": "beranda/profil/1", "m_kategori-m_kategori": "m_kategori/m_kategori/1", "m_buku-m_buku": "m_buku/m_buku/1", "m_anggota-m_anggota": "m_anggota/m_anggota/1", "m_peminjaman-m_peminjaman": "m_peminjaman/m_peminjaman/1", "lap-rekap": "lap/rekap/1", "lap-bulanan": "lap/bulanan/semua" },
  "nav": [
    {"id":1,"parent_id":0,"slot":1,"nama":"Beranda","singkat":"Beranda","deskripsi":"","url":"beranda","ikon":"house"},
    {"id":2,"parent_id":0,"slot":3,"nama":"Dashboard","singkat":"Dashboard","deskripsi":"Ringkasan data","url":"dashboard","ikon":"menu"},
    {"id":3,"parent_id":0,"slot":2,"nama":"Data Master","singkat":"Master","deskripsi":"","url":"","ikon":"database"},
    {"id":4,"parent_id":3,"nama":"Kategori","singkat":"Kategori","deskripsi":"Kelompok koleksi","url":"m_kategori-m_kategori","ikon":""},
    {"id":5,"parent_id":3,"nama":"Buku","singkat":"Buku","deskripsi":"Koleksi dan stok","url":"m_buku-m_buku","ikon":""},
    {"id":6,"parent_id":3,"nama":"Anggota","singkat":"Anggota","deskripsi":"Anggota perpustakaan","url":"m_anggota-m_anggota","ikon":""},
    {"id":7,"parent_id":0,"slot":4,"nama":"Sirkulasi","singkat":"Sirkulasi","deskripsi":"","url":"","ikon":"calendar"},
    {"id":8,"parent_id":7,"nama":"Peminjaman","singkat":"Peminjaman","deskripsi":"Pinjam, kembali, dan bukti pinjam","url":"m_peminjaman-m_peminjaman","ikon":""},
    {"id":9,"parent_id":0,"slot":4,"nama":"Laporan","singkat":"Laporan","deskripsi":"","url":"","ikon":"chart"},
    {"id":10,"parent_id":9,"nama":"Rekap Buku","singkat":"Rekap Buku","deskripsi":"Judul dan stok per kategori","url":"lap-rekap","ikon":""},
    {"id":11,"parent_id":9,"nama":"Peminjaman per Bulan","singkat":"Per Bulan","deskripsi":"Peminjaman per bulan, chip status","url":"lap-bulanan","ikon":""},
    {"id":12,"parent_id":0,"slot":5,"nama":"Profil","singkat":"Profil","deskripsi":"Akun dan hak akses","url":"profil","ikon":"person"}
  ]
};
