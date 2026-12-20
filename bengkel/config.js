/* Konfigurasi Bengkel dan Servis Kendaraan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: bengkel.data.js. */
var appInfo = {
  "nama": "Bengkel dan Servis Kendaraan",
  "organisasi": "Bengkel Contoh",
  "deskripsi": "Order servis dengan suku cadang dan jasa, status pengerjaan, nota, dan rekap.",
  "prefix": "bengkel",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 39, Bandung",
      "Telp 022-0000-1128 | bengkel@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Bengkel Contoh",
    "email": "bengkel@example.com",
    "telepon": "0812-0000-1128",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_servis_pelanggan"]},
  "m_sparepart": {"tb":"sparepart","judul":"Sparepart","sub":"Data master sparepart","cols":["kode","nama","satuan","stok","harga","#n_servis_item_sparepart"]},
  "m_servis": {"tb":"servis","judul":"Servis","sub":"Catatan servis","cols":["nomor","tgl","nama","pelanggan_id","status","#total_servis"],"alur":["Antre","Dikerjakan","Selesai","Diambil"],"anak":[{"tb":"servis_item","cols":["sparepart_id","jumlah","harga","#jml_servis_item"]}]}
};

var appHitung = {
  "jml_servis_item": {"tb":"servis_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_servis": {"tb":"servis","t":"Total","jumlah":{"tb":"servis_item","kol":"#jml_servis_item"}},
  "n_servis_pelanggan": {"tb":"pelanggan","t":"Servis","fmt":"angka","n":"servis"},
  "n_servis_item_sparepart": {"tb":"sparepart","t":"Rincian servis","fmt":"angka","n":"servis_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Servis","tb":"servis","meta":["nama","pelanggan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Bengkel dan Servis Kendaraan."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"servis_item","cols":["sparepart_id","jumlah","harga","#jml_servis_item"]},"ringkas":["#total_servis"],"terbilang":"#total_servis","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Servis per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"servis","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_servis"]],"chip":"status"},
  "rekap": {"judul":"Rekap Servis per Pelanggan","sub":"Jumlah per pelanggan","tb":"servis","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#total_servis"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Servis",
  "tunggu": "Antre",
  "tungguTeks": "belum dikerjakan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = bengkel). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "bengkel/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"bengkel/1/scene",
      "art": "setting",
      "judul": "Bengkel dan Servis Kendaraan",
      "teks": "Order servis dengan suku cadang dan jasa, status pengerjaan, nota, dan rekap.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Servis",
          "m_servis-m_servis"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"bengkel/2/scene",
      "art": "struk",
      "pill": "Servis",
      "judul": "Dari antre sampai diambil",
      "teks": "Catat servis sekali, pantau di dashboard. Saat ini {tunggu} servis berstatus antre.",
      "tombol": [
        [
          "Servis",
          "m_servis-m_servis"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"bengkel/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{pelanggan} data pelanggan dan {servis} servis tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Pelanggan",
          "m_pelanggan-m_pelanggan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Pelanggan",
      "icon": "database",
      "tb": "pelanggan"
    },
    {
      "nama": "Jumlah Sparepart",
      "icon": "person",
      "tb": "sparepart"
    },
    {
      "nama": "Jumlah Servis",
      "icon": "struk",
      "tb": "servis"
    },
    {
      "nama": "Total Servis",
      "icon": "koin",
      "tb": "servis",
      "jumlah": "#total_servis"
    }
  ],
  "kpi2": [
    {
      "nama": "Servis Antre",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Servis Dikerjakan",
      "icon": "process",
      "tb": "servis",
      "saring": {
        "status": "Dikerjakan"
      }
    },
    {
      "nama": "Servis Selesai",
      "icon": "check",
      "tb": "servis",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Servis Diambil",
      "icon": "check",
      "tb": "servis",
      "saring": {
        "status": "Diambil"
      }
    }
  ],
  "bar": {
    "judul": "Servis per Pelanggan",
    "tb": "pelanggan",
    "per": "nama",
    "jumlah": "#n_servis_pelanggan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "servis",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_servis"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Pelanggan",
        "Data acuan aplikasi."
      ],
      [
        "Servis",
        "Catatan utama; alur status di daftar."
      ],
      [
        "Cetak",
        "Cetak bukti dari detail catatan."
      ],
      [
        "Laporan",
        "Rekap per bulan dan per kelompok."
      ]
    ]
  }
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_sparepart-m_sparepart":"m_sparepart/m_sparepart/1","m_servis-m_servis":"m_servis/m_servis/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master sparepart","ikon":"","nama":"Sparepart","singkat":"Sparepart","url":"m_sparepart-m_sparepart"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"setting","slot":4,"nama":"Servis","singkat":"Servis","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan servis","ikon":"","nama":"Servis","singkat":"Servis","url":"m_servis-m_servis"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Servis per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Servis per Pelanggan","singkat":"Servis per Pel","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
