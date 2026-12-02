/* Konfigurasi e-Budgeting (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: e-budgeting.data.js. */
var appInfo = {
  "nama": "e-Budgeting",
  "organisasi": "Pemda Contoh",
  "deskripsi": "Unit, program, anggaran berjenjang, dan realisasi belanja per anggaran.",
  "prefix": "ebudgeting",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 15, Bandung",
      "Telp 022-0000-1104 | ebudgeting@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemda Contoh",
    "email": "ebudgeting@example.com",
    "telepon": "0812-0000-1104",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_unit": {"tb":"unit","judul":"Unit","sub":"Data master unit","cols":["kode","nama","status","#n_anggaran_unit"]},
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status","#n_anggaran_program"]},
  "m_anggaran": {"tb":"anggaran","judul":"Anggaran","sub":"Catatan anggaran","cols":["nomor","tgl","nama","unit_id","program_id","#total_anggaran","status"],"alur":["Draf","Diajukan","Disahkan"],"anak":[{"tb":"realisasi","cols":["nama","jumlah","harga","#jml_realisasi"]}]}
};

var appHitung = {
  "jml_realisasi": {"tb":"realisasi","t":"Subtotal","kali":["jumlah","harga"]},
  "total_anggaran": {"tb":"anggaran","t":"Total","jumlah":{"tb":"realisasi","kol":"#jml_realisasi"}},
  "n_anggaran_unit": {"tb":"unit","t":"Anggaran","fmt":"angka","n":"anggaran"},
  "n_anggaran_program": {"tb":"program","t":"Anggaran","fmt":"angka","n":"anggaran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Anggaran","tb":"anggaran","meta":["nama","unit_id","program_id"],"catatan":["Dokumen ini dicetak dari aplikasi e-Budgeting."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"realisasi","cols":["nama","jumlah","harga","#jml_realisasi"]},"ringkas":["#total_anggaran"],"terbilang":"#total_anggaran","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Anggaran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"anggaran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Pagu","pagu"]],"chip":"status"},
  "rekap": {"judul":"Rekap Anggaran per Unit","sub":"Jumlah per unit","tb":"anggaran","per":"unit_id","pJudul":"Unit","kolom":[["Jumlah"],["Pagu","pagu"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Anggaran",
  "tunggu": "Draf",
  "tungguTeks": "belum diajukan",
  "slides": [
    {
      "kelas": "v0",
      "art": "koin",
      "judul": "e-Budgeting",
      "teks": "Unit, program, anggaran berjenjang, dan realisasi belanja per anggaran.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Anggaran",
          "m_anggaran-m_anggaran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Anggaran",
      "judul": "Dari draf sampai disahkan",
      "teks": "Catat anggaran sekali, pantau di dashboard. Saat ini {tunggu} anggaran berstatus draf.",
      "tombol": [
        [
          "Anggaran",
          "m_anggaran-m_anggaran"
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
      "teks": "{unit} data unit dan {anggaran} anggaran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Unit",
          "m_unit-m_unit"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Unit",
      "icon": "database",
      "tb": "unit"
    },
    {
      "nama": "Jumlah Program",
      "icon": "person",
      "tb": "program"
    },
    {
      "nama": "Jumlah Anggaran",
      "icon": "struk",
      "tb": "anggaran"
    },
    {
      "nama": "Total Pagu",
      "icon": "koin",
      "tb": "anggaran",
      "jumlah": "pagu"
    }
  ],
  "kpi2": [
    {
      "nama": "Anggaran Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Anggaran Diajukan",
      "icon": "process",
      "tb": "anggaran",
      "saring": {
        "status": "Diajukan"
      }
    },
    {
      "nama": "Anggaran Disahkan",
      "icon": "check",
      "tb": "anggaran",
      "saring": {
        "status": "Disahkan"
      }
    }
  ],
  "bar": {
    "judul": "Anggaran per Unit",
    "tb": "unit",
    "per": "nama",
    "jumlah": "#n_anggaran_unit",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "anggaran",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_anggaran"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Unit",
        "Data acuan aplikasi."
      ],
      [
        "Anggaran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_unit-m_unit":"m_unit/m_unit/1","m_program-m_program":"m_program/m_program/1","m_anggaran-m_anggaran":"m_anggaran/m_anggaran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master unit","ikon":"","nama":"Unit","singkat":"Unit","url":"m_unit-m_unit"},
    {"id":5,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"koin","slot":4,"nama":"Anggaran","singkat":"Anggaran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan anggaran","ikon":"","nama":"Anggaran","singkat":"Anggaran","url":"m_anggaran-m_anggaran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Anggaran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per unit","ikon":"","nama":"Rekap Anggaran per Unit","singkat":"Anggaran per U","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
