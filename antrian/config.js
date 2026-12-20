/* Konfigurasi aplikasi Antrian (data saja; tanpa kode). Semua modul bersama di kit (https://kit.donat.id/) membaca berkas ini:
   appInfo = identitas, awalan localStorage, warna status, kop cetak, profil bawaan (script.js, beranda.js, cetak/).
   appModul = halaman daftar (crud.js): tb, judul, sub, cols ("#nama" = appHitung), alur (tombol Lanjut), anak (tab rincian).
   appHitung = kolom hitung (hitung.js): kali | kurang | jumlah | n.
   appCetak = dokumen cetak (cetak/cetak.js). appLaporan = laporan (laporan.js). appBeranda = landing dan dashboard (beranda.js, notif.js).
   menuData = menu dan rute (menu.js). Skema tabel ada di antrian.data.js. */
var appInfo = {
  "nama": "Antrian",
  "organisasi": "Kantor Contoh",
  "deskripsi": "Aplikasi antrian sederhana: layanan, loket, tiket beralur status, laporan, dan dashboard dari satu dataset.",
  "prefix": "antrian",
  "warna": {"Menunggu":"#e0a100","Dipanggil":"#2b9fc9","Buka":"#2e9e5b","Tutup":"#8a8f98"},
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": ["Jl. Contoh No. 3, Bandung", "Telp 022-0000-0002 | antrian@example.com"]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas Antrian",
    "peran": "Administrator",
    "unit": "Kantor Contoh",
    "email": "antrian@example.com",
    "telepon": "0812-0000-0002",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Jenis layanan dan awalan nomor","cols":["kode","nama","awalan","#antri","status"]},
  "m_loket": {"tb":"loket","judul":"Loket","sub":"Loket per layanan","cols":["kode","nama","layanan_id","#dilayani","status"]},
  "m_tiket": {"tb":"tiket","judul":"Tiket Antrian","sub":"Ambil nomor, panggil, dan selesaikan","cols":["nomor","tgl","layanan_id","loket_id","nama","status"],"alur":["Menunggu","Dipanggil","Selesai"]}
};

var appHitung = {
  "antri": {"tb":"layanan","t":"Tiket","fmt":"angka","n":"tiket"},
  "dilayani": {"tb":"loket","t":"Dilayani","fmt":"angka","n":"tiket"}
};

var appCetak = {
  "karcis": {"judul":"Tiket Antrian","kop":"ringkas","tb":"tiket","nomor":"nomor","tanggal":"tgl","meta":["layanan_id","nama"],"catatan":["Mohon menunggu sampai nomor Anda dipanggil.","Tiket hanya berlaku pada tanggal tercetak."]}
};

var appLaporan = {
  "rekap": {"judul":"Rekap Tiket per Layanan","sub":"Jumlah tiket per layanan; chip memilih status","tb":"tiket","per":"layanan_id","pJudul":"Layanan","kolom":[["Tiket"]],"chip":"status"},
  "bulanan": {"judul":"Tiket per Bulan","sub":"Jumlah tiket per bulan; chip memilih status","tb":"tiket","per":"tgl","pJudul":"Bulan","kolom":[["Tiket"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Tiket",
  "tunggu": "Menunggu",
  "tungguTeks": "belum dipanggil",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = antrian). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "antrian/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {"kelas":"v0","gen":"antrian/1/scene","art":"person","judul":"Antrian","teks":"Ambil nomor, panggil, dan layani pengunjung dari satu aplikasi.","tombol":[["Buka Dashboard","dashboard"],["Tiket Antrian","m_tiket-m_tiket"]]},
    {"kelas":"v1","gen":"antrian/2/scene","art":"bel","pill":"Tiket","judul":"Dari menunggu sampai selesai","teks":"Tiket dipanggil ke loket lalu diselesaikan. Saat ini {tunggu} tiket belum dipanggil.","tombol":[["Tiket Antrian","m_tiket-m_tiket"],["Tiket per Bulan","lap-bulanan"]]},
    {"kelas":"v2","gen":"antrian/3/scene","art":"laporan","pill":"Laporan","judul":"Laporan siap cetak","teks":"{layanan} layanan dan {loket} loket. Rekap dibaca dari data yang sama.","tombol":[["Rekap per Layanan","lap-rekap"],["Loket","m_loket-m_loket"]]}
  ],
  "kpi": [
    {"nama":"Jumlah Layanan","icon":"database","tb":"layanan"},
    {"nama":"Jumlah Loket","icon":"house","tb":"loket"},
    {"nama":"Jumlah Tiket","icon":"struk","tb":"tiket"},
    {"nama":"Tiket Selesai","icon":"check","tb":"tiket","saring":{"status":"Selesai"}}
  ],
  "kpi2": [
    {"nama":"Belum Dipanggil","icon":"bel","tunggu":1},
    {"nama":"Sedang Dipanggil","icon":"process","tb":"tiket","saring":{"status":"Dipanggil"}},
    {"nama":"Tiket Selesai","icon":"check","tb":"tiket","saring":{"status":"Selesai"}},
    {"nama":"Loket Buka","icon":"house","tb":"loket","saring":{"status":"Buka"}}
  ],
  "bar": {"judul":"Tiket per Layanan","tb":"layanan","per":"nama","jumlah":"#antri","bagi":1,"satuan":"tiket"},
  "terbaru": {"tb":"tiket","tgl":"tgl","kolom":["tgl","nomor","layanan_id","status"]},
  "alur": {"judul":"Satu alur dari layanan ke laporan","teks":"Setiap tiket dicatat sekali, lalu dipakai oleh tiket cetak, laporan, dan dashboard.","langkah":[["Layanan dan Loket","Jenis layanan dan loket yang melayani."],["Tiket","Menunggu, dipanggil, selesai."],["Cetak","Cetak tiket antrian untuk pengunjung."],["Laporan","Rekap per layanan dan per bulan."]]}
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
  "rute": { "beranda": "beranda/beranda/1", "dashboard": "beranda/dashboard/1", "profil": "beranda/profil/1", "m_layanan-m_layanan": "m_layanan/m_layanan/1", "m_loket-m_loket": "m_loket/m_loket/1", "m_tiket-m_tiket": "m_tiket/m_tiket/1", "lap-rekap": "lap/rekap/1", "lap-bulanan": "lap/bulanan/semua" },
  "nav": [
    {"id":1,"parent_id":0,"slot":1,"nama":"Beranda","singkat":"Beranda","deskripsi":"","url":"beranda","ikon":"house"},
    {"id":2,"parent_id":0,"slot":3,"nama":"Dashboard","singkat":"Dashboard","deskripsi":"Ringkasan data","url":"dashboard","ikon":"menu"},
    {"id":3,"parent_id":0,"slot":2,"nama":"Data Master","singkat":"Master","deskripsi":"","url":"","ikon":"database"},
    {"id":4,"parent_id":3,"nama":"Layanan","singkat":"Layanan","deskripsi":"Jenis layanan","url":"m_layanan-m_layanan","ikon":""},
    {"id":5,"parent_id":3,"nama":"Loket","singkat":"Loket","deskripsi":"Loket per layanan","url":"m_loket-m_loket","ikon":""},
    {"id":6,"parent_id":0,"slot":4,"nama":"Antrian","singkat":"Antrian","deskripsi":"","url":"","ikon":"person"},
    {"id":7,"parent_id":6,"nama":"Tiket","singkat":"Tiket","deskripsi":"Ambil nomor, panggil, selesaikan","url":"m_tiket-m_tiket","ikon":""},
    {"id":8,"parent_id":0,"slot":4,"nama":"Laporan","singkat":"Laporan","deskripsi":"","url":"","ikon":"chart"},
    {"id":9,"parent_id":8,"nama":"Rekap per Layanan","singkat":"Per Layanan","deskripsi":"Tiket per layanan, chip status","url":"lap-rekap","ikon":""},
    {"id":10,"parent_id":8,"nama":"Tiket per Bulan","singkat":"Per Bulan","deskripsi":"Tiket per bulan, chip status","url":"lap-bulanan","ikon":""},
    {"id":11,"parent_id":0,"slot":5,"nama":"Profil","singkat":"Profil","deskripsi":"Akun dan hak akses","url":"profil","ikon":"person"}
  ]
};
