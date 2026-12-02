/* Konfigurasi Manajemen Bansos (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: bansos.data.js. */
var appInfo = {
  "nama": "Manajemen Bansos",
  "organisasi": "Dinas Sosial Contoh",
  "deskripsi": "Program bantuan, penerima, dan penyaluran terjadwal.",
  "prefix": "bansos",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 47, Bandung",
      "Telp 022-0000-1046 | bansos@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Dinas Sosial Contoh",
    "email": "bansos@example.com",
    "telepon": "0812-0000-1046",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status"]},
  "m_penerima": {"tb":"penerima","judul":"Penerima","sub":"Data master penerima","cols":["kode","nama","program_id","telepon","alamat","#n_penyaluran_penerima"]},
  "m_penyaluran": {"tb":"penyaluran","judul":"Penyaluran","sub":"Catatan penyaluran","cols":["nomor","tgl","nama","penerima_id","jenis","status"],"alur":["Dijadwalkan","Disalurkan"]}
};

var appHitung = {
  "n_penyaluran_penerima": {"tb":"penerima","t":"Penyaluran","fmt":"angka","n":"penyaluran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penyaluran","tb":"penyaluran","meta":["nama","penerima_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Bansos."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penyaluran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penyaluran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penyaluran per Penerima","sub":"Jumlah per penerima","tb":"penyaluran","per":"penerima_id","pJudul":"Penerima","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penyaluran",
  "tunggu": "Dijadwalkan",
  "tungguTeks": "belum disalurkan",
  "slides": [
    {
      "kelas": "v0",
      "art": "dompet",
      "judul": "Manajemen Bansos",
      "teks": "Program bantuan, penerima, dan penyaluran terjadwal.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penyaluran",
          "m_penyaluran-m_penyaluran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Penyaluran",
      "judul": "Dari dijadwalkan sampai disalurkan",
      "teks": "Catat penyaluran sekali, pantau di dashboard. Saat ini {tunggu} penyaluran berstatus dijadwalkan.",
      "tombol": [
        [
          "Penyaluran",
          "m_penyaluran-m_penyaluran"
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
      "teks": "{program} data program dan {penyaluran} penyaluran tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Penerima",
      "icon": "person",
      "tb": "penerima"
    },
    {
      "nama": "Jumlah Penyaluran",
      "icon": "struk",
      "tb": "penyaluran"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "penyaluran",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Penyaluran Dijadwalkan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penyaluran Disalurkan",
      "icon": "process",
      "tb": "penyaluran",
      "saring": {
        "status": "Disalurkan"
      }
    }
  ],
  "bar": {
    "judul": "Penyaluran per Penerima",
    "tb": "penerima",
    "per": "nama",
    "jumlah": "#n_penyaluran_penerima",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penyaluran",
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
        "Penyaluran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_program-m_program":"m_program/m_program/1","m_penerima-m_penerima":"m_penerima/m_penerima/1","m_penyaluran-m_penyaluran":"m_penyaluran/m_penyaluran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penerima","ikon":"","nama":"Penerima","singkat":"Penerima","url":"m_penerima-m_penerima"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"dompet","slot":4,"nama":"Penyaluran","singkat":"Penyaluran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penyaluran","ikon":"","nama":"Penyaluran","singkat":"Penyaluran","url":"m_penyaluran-m_penyaluran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penyaluran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penerima","ikon":"","nama":"Rekap Penyaluran per Penerima","singkat":"Penyaluran per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
