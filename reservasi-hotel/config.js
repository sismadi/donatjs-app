/* Konfigurasi Reservasi Hotel (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: reservasi-hotel.data.js. */
var appInfo = {
  "nama": "Reservasi Hotel",
  "organisasi": "Hotel Contoh",
  "deskripsi": "Kamar, tamu, reservasi per malam, check-in dan check-out.",
  "prefix": "reservasihotel",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 17, Bandung",
      "Telp 022-0000-1016 | reservasihotel@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Hotel Contoh",
    "email": "reservasihotel@example.com",
    "telepon": "0812-0000-1016",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kamar": {"tb":"kamar","judul":"Kamar","sub":"Data master kamar","cols":["kode","nama","kapasitas","tarif","status","#n_reservasi_kamar"]},
  "m_tamu": {"tb":"tamu","judul":"Tamu","sub":"Data master tamu","cols":["kode","nama","telepon","status","#n_reservasi_tamu"]},
  "m_reservasi": {"tb":"reservasi","judul":"Reservasi","sub":"Catatan reservasi","cols":["nomor","tgl","tamu_id","kamar_id","#biaya","status"],"alur":["Dipesan","Checkin","Checkout","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"reservasi","t":"Biaya","kali":["malam","tarif"]},
  "n_reservasi_kamar": {"tb":"kamar","t":"Reservasi","fmt":"angka","n":"reservasi"},
  "n_reservasi_tamu": {"tb":"tamu","t":"Reservasi","fmt":"angka","n":"reservasi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Reservasi","tb":"reservasi","meta":["nama","tamu_id","kamar_id"],"catatan":["Dokumen ini dicetak dari aplikasi Reservasi Hotel."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Reservasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"reservasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Reservasi per Tamu","sub":"Jumlah per tamu","tb":"reservasi","per":"tamu_id","pJudul":"Tamu","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Reservasi",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  "slides": [
    {
      "kelas": "v0",
      "art": "calendar",
      "judul": "Reservasi Hotel",
      "teks": "Kamar, tamu, reservasi per malam, check-in dan check-out.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Reservasi",
          "m_reservasi-m_reservasi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Reservasi",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat reservasi sekali, pantau di dashboard. Saat ini {tunggu} reservasi berstatus dipesan.",
      "tombol": [
        [
          "Reservasi",
          "m_reservasi-m_reservasi"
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
      "teks": "{kamar} data kamar dan {reservasi} reservasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kamar",
          "m_kamar-m_kamar"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kamar",
      "icon": "database",
      "tb": "kamar"
    },
    {
      "nama": "Jumlah Tamu",
      "icon": "person",
      "tb": "tamu"
    },
    {
      "nama": "Jumlah Reservasi",
      "icon": "struk",
      "tb": "reservasi"
    },
    {
      "nama": "Total Reservasi",
      "icon": "koin",
      "tb": "reservasi",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Reservasi Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Reservasi Checkin",
      "icon": "process",
      "tb": "reservasi",
      "saring": {
        "status": "Checkin"
      }
    },
    {
      "nama": "Reservasi Checkout",
      "icon": "check",
      "tb": "reservasi",
      "saring": {
        "status": "Checkout"
      }
    },
    {
      "nama": "Reservasi Batal",
      "icon": "check",
      "tb": "reservasi",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Reservasi per Kamar",
    "tb": "kamar",
    "per": "nama",
    "jumlah": "#n_reservasi_kamar",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "reservasi",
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
        "Kamar",
        "Data acuan aplikasi."
      ],
      [
        "Reservasi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kamar-m_kamar":"m_kamar/m_kamar/1","m_tamu-m_tamu":"m_tamu/m_tamu/1","m_reservasi-m_reservasi":"m_reservasi/m_reservasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kamar","ikon":"","nama":"Kamar","singkat":"Kamar","url":"m_kamar-m_kamar"},
    {"id":5,"parent_id":3,"deskripsi":"Data master tamu","ikon":"","nama":"Tamu","singkat":"Tamu","url":"m_tamu-m_tamu"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Reservasi","singkat":"Reservasi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan reservasi","ikon":"","nama":"Reservasi","singkat":"Reservasi","url":"m_reservasi-m_reservasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Reservasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per tamu","ikon":"","nama":"Rekap Reservasi per Tamu","singkat":"Reservasi per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
