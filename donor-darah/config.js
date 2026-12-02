/* Konfigurasi Donor Darah (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: donor-darah.data.js. */
var appInfo = {
  "nama": "Donor Darah",
  "organisasi": "PMI Contoh",
  "deskripsi": "Data donor per golongan darah, kegiatan donasi, dan volume terkumpul.",
  "prefix": "donordarah",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 45, Bandung",
      "Telp 022-0000-1134 | donordarah@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "PMI Contoh",
    "email": "donordarah@example.com",
    "telepon": "0812-0000-1134",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_golongan": {"tb":"golongan","judul":"Golongan","sub":"Data master golongan","cols":["kode","nama","status"]},
  "m_donor": {"tb":"donor","judul":"Donor","sub":"Data master donor","cols":["kode","nama","golongan_id","telepon","alamat","#n_donasi_donor"]},
  "m_donasi": {"tb":"donasi","judul":"Donasi","sub":"Catatan donasi","cols":["nomor","tgl","nama","donor_id","jenis","status"],"alur":["Dicatat","Diperiksa"]}
};

var appHitung = {
  "n_donasi_donor": {"tb":"donor","t":"Donasi","fmt":"angka","n":"donasi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Donasi","tb":"donasi","meta":["nama","donor_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Donor Darah."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Donasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"donasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Volume","volume"]],"chip":"status"},
  "rekap": {"judul":"Rekap Donasi per Donor","sub":"Jumlah per donor","tb":"donasi","per":"donor_id","pJudul":"Donor","kolom":[["Jumlah"],["Volume","volume"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Donasi",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diperiksa",
  "slides": [
    {
      "kelas": "v0",
      "art": "bel",
      "judul": "Donor Darah",
      "teks": "Data donor per golongan darah, kegiatan donasi, dan volume terkumpul.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Donasi",
          "m_donasi-m_donasi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Donasi",
      "judul": "Dari dicatat sampai diperiksa",
      "teks": "Catat donasi sekali, pantau di dashboard. Saat ini {tunggu} donasi berstatus dicatat.",
      "tombol": [
        [
          "Donasi",
          "m_donasi-m_donasi"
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
      "teks": "{golongan} data golongan dan {donasi} donasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Golongan",
          "m_golongan-m_golongan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Golongan",
      "icon": "database",
      "tb": "golongan"
    },
    {
      "nama": "Jumlah Donor",
      "icon": "person",
      "tb": "donor"
    },
    {
      "nama": "Jumlah Donasi",
      "icon": "struk",
      "tb": "donasi"
    },
    {
      "nama": "Total Volume",
      "icon": "koin",
      "tb": "donasi",
      "jumlah": "volume"
    }
  ],
  "kpi2": [
    {
      "nama": "Donasi Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Donasi Diperiksa",
      "icon": "process",
      "tb": "donasi",
      "saring": {
        "status": "Diperiksa"
      }
    }
  ],
  "bar": {
    "judul": "Donasi per Donor",
    "tb": "donor",
    "per": "nama",
    "jumlah": "#n_donasi_donor",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "donasi",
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
        "Golongan",
        "Data acuan aplikasi."
      ],
      [
        "Donasi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_golongan-m_golongan":"m_golongan/m_golongan/1","m_donor-m_donor":"m_donor/m_donor/1","m_donasi-m_donasi":"m_donasi/m_donasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master golongan","ikon":"","nama":"Golongan","singkat":"Golongan","url":"m_golongan-m_golongan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master donor","ikon":"","nama":"Donor","singkat":"Donor","url":"m_donor-m_donor"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"bel","slot":4,"nama":"Donasi","singkat":"Donasi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan donasi","ikon":"","nama":"Donasi","singkat":"Donasi","url":"m_donasi-m_donasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Donasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per donor","ikon":"","nama":"Rekap Donasi per Donor","singkat":"Donasi per Don","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
