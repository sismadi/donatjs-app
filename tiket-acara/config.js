/* Konfigurasi Tiket (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: tiket-acara.data.js. */
var appInfo = {
  "nama": "Tiket",
  "organisasi": "Penyelenggara Contoh",
  "deskripsi": "Acara, pembeli, pemesanan tiket, pembayaran, dan kehadiran.",
  "prefix": "tiketacara",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 24, Bandung",
      "Telp 022-0000-1023 | tiketacara@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Penyelenggara Contoh",
    "email": "tiketacara@example.com",
    "telepon": "0812-0000-1023",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_acara": {"tb":"acara","judul":"Acara","sub":"Data master acara","cols":["kode","nama","kapasitas","tarif","status","#n_tiket_acara"]},
  "m_pembeli": {"tb":"pembeli","judul":"Pembeli","sub":"Data master pembeli","cols":["kode","nama","telepon","status","#n_tiket_pembeli"]},
  "m_tiket": {"tb":"tiket","judul":"Tiket","sub":"Catatan tiket","cols":["nomor","tgl","pembeli_id","acara_id","#biaya","status"],"alur":["Dipesan","Dibayar","Hadir","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"tiket","t":"Biaya","kali":["lembar","tarif"]},
  "n_tiket_acara": {"tb":"acara","t":"Tiket","fmt":"angka","n":"tiket"},
  "n_tiket_pembeli": {"tb":"pembeli","t":"Tiket","fmt":"angka","n":"tiket"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Tiket","tb":"tiket","meta":["nama","pembeli_id","acara_id"],"catatan":["Dokumen ini dicetak dari aplikasi Tiket."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Tiket per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"tiket","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Tiket per Pembeli","sub":"Jumlah per pembeli","tb":"tiket","per":"pembeli_id","pJudul":"Pembeli","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Tiket",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  "slides": [
    {
      "kelas": "v0",
      "art": "qrcode",
      "judul": "Tiket",
      "teks": "Acara, pembeli, pemesanan tiket, pembayaran, dan kehadiran.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Tiket",
          "m_tiket-m_tiket"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Tiket",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat tiket sekali, pantau di dashboard. Saat ini {tunggu} tiket berstatus dipesan.",
      "tombol": [
        [
          "Tiket",
          "m_tiket-m_tiket"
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
      "teks": "{acara} data acara dan {tiket} tiket tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Acara",
          "m_acara-m_acara"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Acara",
      "icon": "database",
      "tb": "acara"
    },
    {
      "nama": "Jumlah Pembeli",
      "icon": "person",
      "tb": "pembeli"
    },
    {
      "nama": "Jumlah Tiket",
      "icon": "struk",
      "tb": "tiket"
    },
    {
      "nama": "Total Tiket",
      "icon": "koin",
      "tb": "tiket",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Tiket Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Tiket Dibayar",
      "icon": "process",
      "tb": "tiket",
      "saring": {
        "status": "Dibayar"
      }
    },
    {
      "nama": "Tiket Hadir",
      "icon": "check",
      "tb": "tiket",
      "saring": {
        "status": "Hadir"
      }
    },
    {
      "nama": "Tiket Batal",
      "icon": "check",
      "tb": "tiket",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Tiket per Acara",
    "tb": "acara",
    "per": "nama",
    "jumlah": "#n_tiket_acara",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "tiket",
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
        "Acara",
        "Data acuan aplikasi."
      ],
      [
        "Tiket",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_acara-m_acara":"m_acara/m_acara/1","m_pembeli-m_pembeli":"m_pembeli/m_pembeli/1","m_tiket-m_tiket":"m_tiket/m_tiket/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master acara","ikon":"","nama":"Acara","singkat":"Acara","url":"m_acara-m_acara"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pembeli","ikon":"","nama":"Pembeli","singkat":"Pembeli","url":"m_pembeli-m_pembeli"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"qrcode","slot":4,"nama":"Penjualan","singkat":"Penjualan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan tiket","ikon":"","nama":"Tiket","singkat":"Tiket","url":"m_tiket-m_tiket"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Tiket per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pembeli","ikon":"","nama":"Rekap Tiket per Pembeli","singkat":"Tiket per Pemb","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
