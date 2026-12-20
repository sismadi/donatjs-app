/* Konfigurasi aplikasi Parkir (data saja; tanpa kode). Semua modul bersama di kit (https://kit.donat.id/) membaca berkas ini:
   appInfo = identitas, awalan localStorage, warna status, kop cetak, profil bawaan (script.js, beranda.js, cetak/).
   appModul = halaman daftar (crud.js): tb, judul, sub, cols ("#nama" = appHitung), alur (tombol Lanjut), anak (tab rincian).
   appHitung = kolom hitung (hitung.js): kali | kurang | jumlah | n.
   appCetak = dokumen cetak (cetak/cetak.js). appLaporan = laporan (laporan.js). appBeranda = landing dan dashboard (beranda.js, notif.js).
   menuData = menu dan rute (menu.js). Skema tabel ada di parkir.data.js. */
var appInfo = {
  "nama": "Parkir",
  "organisasi": "Pengelola Parkir Contoh",
  "deskripsi": "Aplikasi parkir sederhana: area, kendaraan langganan, karcis beralur status, biaya, laporan, dan dashboard dari satu dataset.",
  "prefix": "parkir",
  "warna": {"Masuk":"#e0a100","Keluar":"#2e9e5b"},
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": ["Jl. Contoh No. 4, Bandung", "Telp 022-0000-0003 | parkir@example.com"]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas Parkir",
    "peran": "Administrator",
    "unit": "Pengelola Parkir Contoh",
    "email": "parkir@example.com",
    "telepon": "0812-0000-0003",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_area": {"tb":"area","judul":"Area Parkir","sub":"Area dan kapasitas","cols":["kode","nama","kapasitas","#banyak","status"]},
  "m_kendaraan": {"tb":"kendaraan","judul":"Kendaraan","sub":"Kendaraan langganan (plat di kolom nama)"},
  "m_karcis": {"tb":"karcis","judul":"Karcis Parkir","sub":"Masuk, keluar, dan biaya parkir","cols":["nomor","tgl","plat","area_id","jam","tarif","#biaya","status"],"alur":["Masuk","Keluar"]}
};

var appHitung = {
  "biaya": {"tb":"karcis","t":"Biaya","kali":["jam","tarif"]},
  "banyak": {"tb":"area","t":"Karcis","fmt":"angka","n":"karcis"}
};

var appCetak = {
  "karcis": {"judul":"Karcis Parkir","kop":"ringkas","tb":"karcis","nomor":"nomor","tanggal":"tgl","meta":["plat","jenis","area_id"],"ringkas":["jam","tarif","#biaya"],"terbilang":"#biaya","ttd":[["Petugas","Nama Petugas","Petugas Parkir"]],"catatan":["Simpan karcis ini sampai kendaraan keluar.","Kehilangan karcis dikenakan ketentuan pengelola."]}
};

var appLaporan = {
  "rekap": {"judul":"Rekap Parkir per Area","sub":"Karcis, jam, dan pendapatan per area; chip memilih status","tb":"karcis","per":"area_id","pJudul":"Area","kolom":[["Karcis"],["Jam","jam"],["Pendapatan","#biaya"]],"chip":"status"},
  "bulanan": {"judul":"Parkir per Bulan","sub":"Karcis dan pendapatan per bulan; chip memilih jenis kendaraan","tb":"karcis","per":"tgl","pJudul":"Bulan","kolom":[["Karcis"],["Pendapatan","#biaya"]],"chip":"jenis"}
};

var appBeranda = {
  "istilah": "Karcis",
  "tunggu": "Masuk",
  "tungguTeks": "masih parkir",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = parkir). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "parkir/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {"kelas":"v0","gen":"parkir/1/scene","art":"card","judul":"Parkir","teks":"Catat kendaraan masuk dan keluar, hitung biaya, dan pantau pendapatan dari satu aplikasi.","tombol":[["Buka Dashboard","dashboard"],["Karcis Parkir","m_karcis-m_karcis"]]},
    {"kelas":"v1","gen":"parkir/2/scene","art":"process","pill":"Karcis","judul":"Dari masuk sampai keluar","teks":"Karcis dibuat saat masuk, lalu diselesaikan saat keluar. Saat ini {tunggu} kendaraan masih parkir.","tombol":[["Karcis Parkir","m_karcis-m_karcis"],["Parkir per Bulan","lap-bulanan"]]},
    {"kelas":"v2","gen":"parkir/3/scene","art":"laporan","pill":"Laporan","judul":"Laporan siap cetak","teks":"{area} area dan {kendaraan} kendaraan langganan. Rekap dibaca dari data yang sama.","tombol":[["Rekap per Area","lap-rekap"],["Area Parkir","m_area-m_area"]]}
  ],
  "kpi": [
    {"nama":"Jumlah Area","icon":"database","tb":"area"},
    {"nama":"Kendaraan Langganan","icon":"person","tb":"kendaraan"},
    {"nama":"Jumlah Karcis","icon":"struk","tb":"karcis"},
    {"nama":"Pendapatan","icon":"koin","tb":"karcis","jumlah":"#biaya","saring":{"status":"Keluar"}}
  ],
  "kpi2": [
    {"nama":"Masih Parkir","icon":"bel","tunggu":1},
    {"nama":"Sudah Keluar","icon":"check","tb":"karcis","saring":{"status":"Keluar"}},
    {"nama":"Karcis Motor","icon":"card","tb":"karcis","saring":{"jenis":"Motor"}},
    {"nama":"Karcis Mobil","icon":"card","tb":"karcis","saring":{"jenis":"Mobil"}}
  ],
  "bar": {"judul":"Karcis per Area","tb":"area","per":"nama","jumlah":"#banyak","bagi":1,"satuan":"karcis"},
  "terbaru": {"tb":"karcis","tgl":"tgl","kolom":["tgl","nomor","plat","status"]},
  "alur": {"judul":"Satu alur dari area ke laporan","teks":"Setiap karcis dicatat sekali, lalu dipakai oleh cetak karcis, laporan, dan dashboard.","langkah":[["Area dan Kendaraan","Area parkir, kapasitas, dan kendaraan langganan."],["Karcis","Masuk lalu keluar; biaya = jam x tarif."],["Cetak","Cetak karcis parkir dengan terbilang."],["Laporan","Rekap per area dan per bulan."]]}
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
  "rute": { "beranda": "beranda/beranda/1", "dashboard": "beranda/dashboard/1", "profil": "beranda/profil/1", "m_area-m_area": "m_area/m_area/1", "m_kendaraan-m_kendaraan": "m_kendaraan/m_kendaraan/1", "m_karcis-m_karcis": "m_karcis/m_karcis/1", "lap-rekap": "lap/rekap/1", "lap-bulanan": "lap/bulanan/semua" },
  "nav": [
    {"id":1,"parent_id":0,"slot":1,"nama":"Beranda","singkat":"Beranda","deskripsi":"","url":"beranda","ikon":"house"},
    {"id":2,"parent_id":0,"slot":3,"nama":"Dashboard","singkat":"Dashboard","deskripsi":"Ringkasan data","url":"dashboard","ikon":"menu"},
    {"id":3,"parent_id":0,"slot":2,"nama":"Data Master","singkat":"Master","deskripsi":"","url":"","ikon":"database"},
    {"id":4,"parent_id":3,"nama":"Area Parkir","singkat":"Area","deskripsi":"Area dan kapasitas","url":"m_area-m_area","ikon":""},
    {"id":5,"parent_id":3,"nama":"Kendaraan","singkat":"Kendaraan","deskripsi":"Kendaraan langganan","url":"m_kendaraan-m_kendaraan","ikon":""},
    {"id":6,"parent_id":0,"slot":4,"nama":"Parkir","singkat":"Parkir","deskripsi":"","url":"","ikon":"card"},
    {"id":7,"parent_id":6,"nama":"Karcis","singkat":"Karcis","deskripsi":"Masuk, keluar, dan biaya","url":"m_karcis-m_karcis","ikon":""},
    {"id":8,"parent_id":0,"slot":4,"nama":"Laporan","singkat":"Laporan","deskripsi":"","url":"","ikon":"chart"},
    {"id":9,"parent_id":8,"nama":"Rekap per Area","singkat":"Per Area","deskripsi":"Karcis dan pendapatan per area","url":"lap-rekap","ikon":""},
    {"id":10,"parent_id":8,"nama":"Parkir per Bulan","singkat":"Per Bulan","deskripsi":"Per bulan, chip jenis kendaraan","url":"lap-bulanan","ikon":""},
    {"id":11,"parent_id":0,"slot":5,"nama":"Profil","singkat":"Profil","deskripsi":"Akun dan hak akses","url":"profil","ikon":"person"}
  ]
};
