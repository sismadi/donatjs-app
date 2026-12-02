/* Konfigurasi Manajemen Panti dan Yayasan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: panti-yayasan.data.js. */
var appInfo = {
  "nama": "Manajemen Panti dan Yayasan",
  "organisasi": "Yayasan Contoh",
  "deskripsi": "Penghuni per program, bantuan dan donasi masuk, serta rekap per bulan.",
  "prefix": "pantiyayasan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 46, Bandung",
      "Telp 022-0000-1135 | pantiyayasan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Yayasan Contoh",
    "email": "pantiyayasan@example.com",
    "telepon": "0812-0000-1135",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status"]},
  "m_penghuni": {"tb":"penghuni","judul":"Penghuni","sub":"Data master penghuni","cols":["kode","nama","program_id","telepon","alamat","#n_bantuan_penghuni"]},
  "m_bantuan": {"tb":"bantuan","judul":"Bantuan","sub":"Catatan bantuan","cols":["nomor","tgl","nama","penghuni_id","jenis","status"],"alur":["Dicatat","Diverifikasi"]}
};

var appHitung = {
  "n_bantuan_penghuni": {"tb":"penghuni","t":"Bantuan","fmt":"angka","n":"bantuan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Bantuan","tb":"bantuan","meta":["nama","penghuni_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Panti dan Yayasan."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Bantuan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"bantuan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Bantuan per Penghuni","sub":"Jumlah per penghuni","tb":"bantuan","per":"penghuni_id","pJudul":"Penghuni","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Bantuan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "Manajemen Panti dan Yayasan",
      "teks": "Penghuni per program, bantuan dan donasi masuk, serta rekap per bulan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Bantuan",
          "m_bantuan-m_bantuan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Bantuan",
      "judul": "Dari dicatat sampai diverifikasi",
      "teks": "Catat bantuan sekali, pantau di dashboard. Saat ini {tunggu} bantuan berstatus dicatat.",
      "tombol": [
        [
          "Bantuan",
          "m_bantuan-m_bantuan"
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
      "teks": "{program} data program dan {bantuan} bantuan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Program",
          "m_program-m_program"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Program",
      "icon": "database",
      "tb": "program"
    },
    {
      "nama": "Jumlah Penghuni",
      "icon": "person",
      "tb": "penghuni"
    },
    {
      "nama": "Jumlah Bantuan",
      "icon": "struk",
      "tb": "bantuan"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "bantuan",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Bantuan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Bantuan Diverifikasi",
      "icon": "process",
      "tb": "bantuan",
      "saring": {
        "status": "Diverifikasi"
      }
    }
  ],
  "bar": {
    "judul": "Bantuan per Penghuni",
    "tb": "penghuni",
    "per": "nama",
    "jumlah": "#n_bantuan_penghuni",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "bantuan",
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
        "Program",
        "Data acuan aplikasi."
      ],
      [
        "Bantuan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_program-m_program":"m_program/m_program/1","m_penghuni-m_penghuni":"m_penghuni/m_penghuni/1","m_bantuan-m_bantuan":"m_bantuan/m_bantuan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penghuni","ikon":"","nama":"Penghuni","singkat":"Penghuni","url":"m_penghuni-m_penghuni"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Bantuan","singkat":"Bantuan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan bantuan","ikon":"","nama":"Bantuan","singkat":"Bantuan","url":"m_bantuan-m_bantuan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Bantuan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penghuni","ikon":"","nama":"Rekap Bantuan per Penghuni","singkat":"Bantuan per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
