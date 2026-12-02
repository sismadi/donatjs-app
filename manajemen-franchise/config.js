/* Konfigurasi Manajemen Franchise (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-franchise.data.js. */
var appInfo = {
  "nama": "Manajemen Franchise",
  "organisasi": "Waralaba Contoh",
  "deskripsi": "Gerai per wilayah, royalti, dan penagihan biaya waralaba.",
  "prefix": "manajemenfranchise",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 31, Bandung",
      "Telp 022-0000-1120 | manajemenfranchise@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Waralaba Contoh",
    "email": "manajemenfranchise@example.com",
    "telepon": "0812-0000-1120",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_wilayah": {"tb":"wilayah","judul":"Wilayah","sub":"Data master wilayah","cols":["kode","nama","status"]},
  "m_gerai": {"tb":"gerai","judul":"Gerai","sub":"Data master gerai","cols":["kode","nama","wilayah_id","telepon","alamat","#n_royalti_gerai"]},
  "m_royalti": {"tb":"royalti","judul":"Royalti","sub":"Catatan royalti","cols":["nomor","tgl","nama","gerai_id","jenis","status"],"alur":["Ditagih","Lunas"]}
};

var appHitung = {
  "n_royalti_gerai": {"tb":"gerai","t":"Royalti","fmt":"angka","n":"royalti"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Royalti","tb":"royalti","meta":["nama","gerai_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Franchise."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Royalti per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"royalti","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Royalti per Gerai","sub":"Jumlah per gerai","tb":"royalti","per":"gerai_id","pJudul":"Gerai","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Royalti",
  "tunggu": "Ditagih",
  "tungguTeks": "belum lunas",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "Manajemen Franchise",
      "teks": "Gerai per wilayah, royalti, dan penagihan biaya waralaba.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Royalti",
          "m_royalti-m_royalti"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Royalti",
      "judul": "Dari ditagih sampai lunas",
      "teks": "Catat royalti sekali, pantau di dashboard. Saat ini {tunggu} royalti berstatus ditagih.",
      "tombol": [
        [
          "Royalti",
          "m_royalti-m_royalti"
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
      "teks": "{wilayah} data wilayah dan {royalti} royalti tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Wilayah",
          "m_wilayah-m_wilayah"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Wilayah",
      "icon": "database",
      "tb": "wilayah"
    },
    {
      "nama": "Jumlah Gerai",
      "icon": "person",
      "tb": "gerai"
    },
    {
      "nama": "Jumlah Royalti",
      "icon": "struk",
      "tb": "royalti"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "royalti",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Royalti Ditagih",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Royalti Lunas",
      "icon": "process",
      "tb": "royalti",
      "saring": {
        "status": "Lunas"
      }
    }
  ],
  "bar": {
    "judul": "Royalti per Gerai",
    "tb": "gerai",
    "per": "nama",
    "jumlah": "#n_royalti_gerai",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "royalti",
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
        "Wilayah",
        "Data acuan aplikasi."
      ],
      [
        "Royalti",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_wilayah-m_wilayah":"m_wilayah/m_wilayah/1","m_gerai-m_gerai":"m_gerai/m_gerai/1","m_royalti-m_royalti":"m_royalti/m_royalti/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master wilayah","ikon":"","nama":"Wilayah","singkat":"Wilayah","url":"m_wilayah-m_wilayah"},
    {"id":5,"parent_id":3,"deskripsi":"Data master gerai","ikon":"","nama":"Gerai","singkat":"Gerai","url":"m_gerai-m_gerai"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Royalti","singkat":"Royalti","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan royalti","ikon":"","nama":"Royalti","singkat":"Royalti","url":"m_royalti-m_royalti"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Royalti per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per gerai","ikon":"","nama":"Rekap Royalti per Gerai","singkat":"Royalti per Ge","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
