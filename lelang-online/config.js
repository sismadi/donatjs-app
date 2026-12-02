/* Konfigurasi Lelang Online (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: lelang-online.data.js. */
var appInfo = {
  "nama": "Lelang Online",
  "organisasi": "Balai Lelang Contoh",
  "deskripsi": "Lot lelang, peserta, dan penawaran berurutan. Penawaran real-time belum ada; layar perlu dimuat ulang.",
  "prefix": "lelangonline",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 16, Bandung",
      "Telp 022-0000-1015 | lelangonline@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Balai Lelang Contoh",
    "email": "lelangonline@example.com",
    "telepon": "0812-0000-1015",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_lot": {"tb":"lot","judul":"Lot","sub":"Data master lot","cols":["kode","nama","harga_awal","status","#n_penawaran_lot"]},
  "m_peserta": {"tb":"peserta","judul":"Peserta","sub":"Data master peserta","cols":["kode","nama","telepon","status","#n_penawaran_peserta"]},
  "m_penawaran": {"tb":"penawaran","judul":"Penawaran","sub":"Catatan penawaran","cols":["nomor","tgl","nama","lot_id","peserta_id","status"],"alur":["Masuk","Menang","Kalah"]}
};

var appHitung = {
  "n_penawaran_lot": {"tb":"lot","t":"Penawaran","fmt":"angka","n":"penawaran"},
  "n_penawaran_peserta": {"tb":"peserta","t":"Penawaran","fmt":"angka","n":"penawaran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penawaran","tb":"penawaran","meta":["nama","lot_id","peserta_id"],"catatan":["Dokumen ini dicetak dari aplikasi Lelang Online."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penawaran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penawaran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nilai","nilai"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penawaran per Lot","sub":"Jumlah per lot","tb":"penawaran","per":"lot_id","pJudul":"Lot","kolom":[["Jumlah"],["Nilai","nilai"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penawaran",
  "tunggu": "Masuk",
  "tungguTeks": "belum ditetapkan",
  "slides": [
    {
      "kelas": "v0",
      "art": "koin",
      "judul": "Lelang Online",
      "teks": "Lot lelang, peserta, dan penawaran berurutan. Penawaran real-time belum ada; layar perlu dimuat ulang.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penawaran",
          "m_penawaran-m_penawaran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Penawaran",
      "judul": "Dari masuk sampai kalah",
      "teks": "Catat penawaran sekali, pantau di dashboard. Saat ini {tunggu} penawaran berstatus masuk.",
      "tombol": [
        [
          "Penawaran",
          "m_penawaran-m_penawaran"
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
      "teks": "{lot} data lot dan {penawaran} penawaran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Lot",
          "m_lot-m_lot"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Lot",
      "icon": "database",
      "tb": "lot"
    },
    {
      "nama": "Jumlah Peserta",
      "icon": "person",
      "tb": "peserta"
    },
    {
      "nama": "Jumlah Penawaran",
      "icon": "struk",
      "tb": "penawaran"
    },
    {
      "nama": "Total Nilai",
      "icon": "koin",
      "tb": "penawaran",
      "jumlah": "nilai"
    }
  ],
  "kpi2": [
    {
      "nama": "Penawaran Masuk",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penawaran Menang",
      "icon": "process",
      "tb": "penawaran",
      "saring": {
        "status": "Menang"
      }
    },
    {
      "nama": "Penawaran Kalah",
      "icon": "check",
      "tb": "penawaran",
      "saring": {
        "status": "Kalah"
      }
    }
  ],
  "bar": {
    "judul": "Penawaran per Lot",
    "tb": "lot",
    "per": "nama",
    "jumlah": "#n_penawaran_lot",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penawaran",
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
        "Lot",
        "Data acuan aplikasi."
      ],
      [
        "Penawaran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_lot-m_lot":"m_lot/m_lot/1","m_peserta-m_peserta":"m_peserta/m_peserta/1","m_penawaran-m_penawaran":"m_penawaran/m_penawaran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master lot","ikon":"","nama":"Lot","singkat":"Lot","url":"m_lot-m_lot"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peserta","ikon":"","nama":"Peserta","singkat":"Peserta","url":"m_peserta-m_peserta"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"koin","slot":4,"nama":"Penawaran","singkat":"Penawaran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penawaran","ikon":"","nama":"Penawaran","singkat":"Penawaran","url":"m_penawaran-m_penawaran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penawaran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per lot","ikon":"","nama":"Rekap Penawaran per Lot","singkat":"Penawaran per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
