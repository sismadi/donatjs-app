/* Konfigurasi Manajemen Masjid dan Rumah Ibadah (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: masjid.data.js. */
var appInfo = {
  "nama": "Manajemen Masjid dan Rumah Ibadah",
  "organisasi": "Masjid Contoh",
  "deskripsi": "Jamaah per bidang, penerimaan infaq, zakat, wakaf, dan penyalurannya.",
  "prefix": "masjid",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 44, Bandung",
      "Telp 022-0000-1133 | masjid@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Masjid Contoh",
    "email": "masjid@example.com",
    "telepon": "0812-0000-1133",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_bidang": {"tb":"bidang","judul":"Bidang","sub":"Data master bidang","cols":["kode","nama","status"]},
  "m_jamaah": {"tb":"jamaah","judul":"Jamaah","sub":"Data master jamaah","cols":["kode","nama","bidang_id","telepon","alamat","#n_infaq_jamaah"]},
  "m_infaq": {"tb":"infaq","judul":"Infaq","sub":"Catatan infaq","cols":["nomor","tgl","nama","jamaah_id","jenis","status"],"alur":["Dicatat","Disalurkan"]}
};

var appHitung = {
  "n_infaq_jamaah": {"tb":"jamaah","t":"Infaq","fmt":"angka","n":"infaq"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Infaq","tb":"infaq","meta":["nama","jamaah_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Masjid dan Rumah Ibadah."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Infaq per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"infaq","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Infaq per Jamaah","sub":"Jumlah per jamaah","tb":"infaq","per":"jamaah_id","pJudul":"Jamaah","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Infaq",
  "tunggu": "Dicatat",
  "tungguTeks": "belum disalurkan",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "Manajemen Masjid dan Rumah Ibadah",
      "teks": "Jamaah per bidang, penerimaan infaq, zakat, wakaf, dan penyalurannya.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Infaq",
          "m_infaq-m_infaq"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Infaq",
      "judul": "Dari dicatat sampai disalurkan",
      "teks": "Catat infaq sekali, pantau di dashboard. Saat ini {tunggu} infaq berstatus dicatat.",
      "tombol": [
        [
          "Infaq",
          "m_infaq-m_infaq"
        ],
        [
          "Laporan",
          "lap-bulanan"
        ]
      ]
    },
    {
      "kelas": "v2",
      "art": "laporan",
      "pill": "Laporan",
      "judul": "Laporan siap cetak",
      "teks": "{bidang} data bidang dan {infaq} infaq tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Bidang",
          "m_bidang-m_bidang"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Bidang",
      "icon": "database",
      "tb": "bidang"
    },
    {
      "nama": "Jumlah Jamaah",
      "icon": "person",
      "tb": "jamaah"
    },
    {
      "nama": "Jumlah Infaq",
      "icon": "struk",
      "tb": "infaq"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "infaq",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Infaq Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Infaq Disalurkan",
      "icon": "process",
      "tb": "infaq",
      "saring": {
        "status": "Disalurkan"
      }
    }
  ],
  "bar": {
    "judul": "Infaq per Jamaah",
    "tb": "jamaah",
    "per": "nama",
    "jumlah": "#n_infaq_jamaah",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "infaq",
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
        "Bidang",
        "Data acuan aplikasi."
      ],
      [
        "Infaq",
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

var menuData = {
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_bidang-m_bidang":"m_bidang/m_bidang/1","m_jamaah-m_jamaah":"m_jamaah/m_jamaah/1","m_infaq-m_infaq":"m_infaq/m_infaq/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master bidang","ikon":"","nama":"Bidang","singkat":"Bidang","url":"m_bidang-m_bidang"},
    {"id":5,"parent_id":3,"deskripsi":"Data master jamaah","ikon":"","nama":"Jamaah","singkat":"Jamaah","url":"m_jamaah-m_jamaah"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Infaq","singkat":"Infaq","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan infaq","ikon":"","nama":"Infaq","singkat":"Infaq","url":"m_infaq-m_infaq"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Infaq per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per jamaah","ikon":"","nama":"Rekap Infaq per Jamaah","singkat":"Infaq per Jama","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
