/* Konfigurasi Kalender dan Penjadwalan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kalender-penjadwalan.data.js. */
var appInfo = {
  "nama": "Kalender dan Penjadwalan",
  "organisasi": "Pribadi",
  "deskripsi": "Beberapa kalender, agenda berdurasi, dan status terjadwal sampai selesai.",
  "prefix": "kalenderpenjadwalan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 83, Bandung",
      "Telp 022-0000-1082 | kalenderpenjadwalan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pribadi",
    "email": "kalenderpenjadwalan@example.com",
    "telepon": "0812-0000-1082",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kalender": {"tb":"kalender","judul":"Kalender","sub":"Data master kalender","cols":["kode","nama","status","#n_agenda_kalender"]},
  "m_agenda": {"tb":"agenda","judul":"Agenda","sub":"Catatan agenda","cols":["nomor","tgl","nama","kalender_id","lokasi","status"],"alur":["Terjadwal","Selesai","Batal"]}
};

var appHitung = {
  "n_agenda_kalender": {"tb":"kalender","t":"Agenda","fmt":"angka","n":"agenda"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Agenda","tb":"agenda","meta":["nama","kalender_id","lokasi"],"catatan":["Dokumen ini dicetak dari aplikasi Kalender dan Penjadwalan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Agenda per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"agenda","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Durasi","durasi"]],"chip":"status"},
  "rekap": {"judul":"Rekap Agenda per Kalender","sub":"Jumlah per kalender","tb":"agenda","per":"kalender_id","pJudul":"Kalender","kolom":[["Jumlah"],["Durasi","durasi"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Agenda",
  "tunggu": "Terjadwal",
  "tungguTeks": "belum berlangsung",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = kalender-penjadwalan). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "kalender-penjadwalan/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {
      "kelas": "v0",
      "gen":"kalender-penjadwalan/1/scene",
      "art": "calendar",
      "judul": "Kalender dan Penjadwalan",
      "teks": "Beberapa kalender, agenda berdurasi, dan status terjadwal sampai selesai.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Agenda",
          "m_agenda-m_agenda"
        ]
      ]
    },
    {
      "kelas": "v1",
      "gen":"kalender-penjadwalan/2/scene",
      "art": "struk",
      "pill": "Agenda",
      "judul": "Dari terjadwal sampai batal",
      "teks": "Catat agenda sekali, pantau di dashboard. Saat ini {tunggu} agenda berstatus terjadwal.",
      "tombol": [
        [
          "Agenda",
          "m_agenda-m_agenda"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "gen":"kalender-penjadwalan/3/scene",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{kalender} data kalender dan {agenda} agenda tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kalender",
          "m_kalender-m_kalender"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kalender",
      "icon": "database",
      "tb": "kalender"
    },
    {
      "nama": "Jumlah Agenda",
      "icon": "struk",
      "tb": "agenda"
    },
    {
      "nama": "Total Durasi",
      "icon": "koin",
      "tb": "agenda",
      "jumlah": "durasi"
    }
  ],
  "kpi2": [
    {
      "nama": "Agenda Terjadwal",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Agenda Selesai",
      "icon": "process",
      "tb": "agenda",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Agenda Batal",
      "icon": "check",
      "tb": "agenda",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Agenda per Kalender",
    "tb": "kalender",
    "per": "nama",
    "jumlah": "#n_agenda_kalender",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "agenda",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Kalender",
        "Data acuan aplikasi."
      ],
      [
        "Agenda",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kalender-m_kalender":"m_kalender/m_kalender/1","m_agenda-m_agenda":"m_agenda/m_agenda/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kalender","ikon":"","nama":"Kalender","singkat":"Kalender","url":"m_kalender-m_kalender"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Kalender","singkat":"Kalender","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan agenda","ikon":"","nama":"Agenda","singkat":"Agenda","url":"m_agenda-m_agenda"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Agenda per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per kalender","ikon":"","nama":"Rekap Agenda per Kalender","singkat":"Agenda per Kal","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
