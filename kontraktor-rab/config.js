/* Konfigurasi Kontraktor dan Manajemen Konstruksi (RAB) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kontraktor-rab.data.js. */
var appInfo = {
  "nama": "Kontraktor dan Manajemen Konstruksi (RAB)",
  "organisasi": "Kontraktor Contoh",
  "deskripsi": "Material, klien, dan rencana anggaran biaya per proyek dengan total otomatis.",
  "prefix": "kontraktorrab",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 42, Bandung",
      "Telp 022-0000-1131 | kontraktorrab@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kontraktor Contoh",
    "email": "kontraktorrab@example.com",
    "telepon": "0812-0000-1131",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_klien": {"tb":"klien","judul":"Klien","sub":"Data master klien","cols":["kode","nama","telepon","status","#n_rab_klien"]},
  "m_material": {"tb":"material","judul":"Material","sub":"Data master material","cols":["kode","nama","satuan","harga","status","#n_rab_item_material"]},
  "m_rab": {"tb":"rab","judul":"Rab","sub":"Catatan rab","cols":["nomor","tgl","nama","klien_id","status","#total_rab"],"alur":["Draft","Disetujui","Berjalan","Selesai"],"anak":[{"tb":"rab_item","cols":["material_id","jumlah","harga","#jml_rab_item"]}]}
};

var appHitung = {
  "jml_rab_item": {"tb":"rab_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_rab": {"tb":"rab","t":"Total","jumlah":{"tb":"rab_item","kol":"#jml_rab_item"}},
  "n_rab_klien": {"tb":"klien","t":"Rab","fmt":"angka","n":"rab"},
  "n_rab_item_material": {"tb":"material","t":"Rincian rab","fmt":"angka","n":"rab_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Rab","tb":"rab","meta":["nama","klien_id"],"catatan":["Dokumen ini dicetak dari aplikasi Kontraktor dan Manajemen Konstruksi (RAB)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"rab_item","cols":["material_id","jumlah","harga","#jml_rab_item"]},"ringkas":["#total_rab"],"terbilang":"#total_rab","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Rab per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"rab","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_rab"]],"chip":"status"},
  "rekap": {"judul":"Rekap Rab per Klien","sub":"Jumlah per klien","tb":"rab","per":"klien_id","pJudul":"Klien","kolom":[["Jumlah"],["Total","#total_rab"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Rab",
  "tunggu": "Draft",
  "tungguTeks": "belum disetujui",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = kontraktor-rab). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "kontraktor-rab/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"kontraktor-rab/1/scene",
      "art": "neraca",
      "judul": "Kontraktor dan Manajemen Konstruksi (RAB)",
      "teks": "Material, klien, dan rencana anggaran biaya per proyek dengan total otomatis.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Rab",
          "m_rab-m_rab"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"kontraktor-rab/2/scene",
      "art": "struk",
      "pill": "Rab",
      "judul": "Dari draft sampai selesai",
      "teks": "Catat rab sekali, pantau di dashboard. Saat ini {tunggu} rab berstatus draft.",
      "tombol": [
        [
          "Rab",
          "m_rab-m_rab"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"kontraktor-rab/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{klien} data klien dan {rab} rab tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Klien",
          "m_klien-m_klien"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Klien",
      "icon": "database",
      "tb": "klien"
    },
    {
      "nama": "Jumlah Material",
      "icon": "person",
      "tb": "material"
    },
    {
      "nama": "Jumlah Rab",
      "icon": "struk",
      "tb": "rab"
    },
    {
      "nama": "Total Rab",
      "icon": "koin",
      "tb": "rab",
      "jumlah": "#total_rab"
    }
  ],
  "kpi2": [
    {
      "nama": "Rab Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Rab Disetujui",
      "icon": "process",
      "tb": "rab",
      "saring": {
        "status": "Disetujui"
      }
    },
    {
      "nama": "Rab Berjalan",
      "icon": "check",
      "tb": "rab",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Rab Selesai",
      "icon": "check",
      "tb": "rab",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Rab per Klien",
    "tb": "klien",
    "per": "nama",
    "jumlah": "#n_rab_klien",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "rab",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_rab"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Klien",
        "Data acuan aplikasi."
      ],
      [
        "Rab",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_klien-m_klien":"m_klien/m_klien/1","m_material-m_material":"m_material/m_material/1","m_rab-m_rab":"m_rab/m_rab/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master klien","ikon":"","nama":"Klien","singkat":"Klien","url":"m_klien-m_klien"},
    {"id":5,"parent_id":3,"deskripsi":"Data master material","ikon":"","nama":"Material","singkat":"Material","url":"m_material-m_material"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"neraca","slot":4,"nama":"RAB","singkat":"RAB","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan rab","ikon":"","nama":"Rab","singkat":"Rab","url":"m_rab-m_rab"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Rab per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per klien","ikon":"","nama":"Rekap Rab per Klien","singkat":"Rab per Klien","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
