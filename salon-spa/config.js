/* Konfigurasi Salon dan Spa Booking (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: salon-spa.data.js. */
var appInfo = {
  "nama": "Salon dan Spa Booking",
  "organisasi": "Salon Contoh",
  "deskripsi": "Reservasi perawatan dengan terapis, durasi, dan biaya, lengkap dengan rekap.",
  "prefix": "salonspa",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 40, Bandung",
      "Telp 022-0000-1129 | salonspa@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Salon Contoh",
    "email": "salonspa@example.com",
    "telepon": "0812-0000-1129",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_terapis": {"tb":"terapis","judul":"Terapis","sub":"Data master terapis","cols":["kode","nama","kapasitas","tarif","status","#n_reservasi_terapis"]},
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_reservasi_pelanggan"]},
  "m_reservasi": {"tb":"reservasi","judul":"Reservasi","sub":"Catatan reservasi","cols":["nomor","tgl","pelanggan_id","terapis_id","#biaya","status"],"alur":["Dipesan","Checkin","Selesai","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"reservasi","t":"Biaya","kali":["jam","tarif"]},
  "n_reservasi_terapis": {"tb":"terapis","t":"Reservasi","fmt":"angka","n":"reservasi"},
  "n_reservasi_pelanggan": {"tb":"pelanggan","t":"Reservasi","fmt":"angka","n":"reservasi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Reservasi","tb":"reservasi","meta":["nama","pelanggan_id","terapis_id"],"catatan":["Dokumen ini dicetak dari aplikasi Salon dan Spa Booking."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Reservasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"reservasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Reservasi per Pelanggan","sub":"Jumlah per pelanggan","tb":"reservasi","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Reservasi",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  "slides": [
    {
      "kelas": "v0",
      "art": "calendar",
      "judul": "Salon dan Spa Booking",
      "teks": "Reservasi perawatan dengan terapis, durasi, dan biaya, lengkap dengan rekap.",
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
      "teks": "{terapis} data terapis dan {reservasi} reservasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Terapis",
          "m_terapis-m_terapis"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Terapis",
      "icon": "database",
      "tb": "terapis"
    },
    {
      "nama": "Jumlah Pelanggan",
      "icon": "person",
      "tb": "pelanggan"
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
      "nama": "Reservasi Selesai",
      "icon": "check",
      "tb": "reservasi",
      "saring": {
        "status": "Selesai"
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
    "judul": "Reservasi per Terapis",
    "tb": "terapis",
    "per": "nama",
    "jumlah": "#n_reservasi_terapis",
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
        "Terapis",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_terapis-m_terapis":"m_terapis/m_terapis/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_reservasi-m_reservasi":"m_reservasi/m_reservasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master terapis","ikon":"","nama":"Terapis","singkat":"Terapis","url":"m_terapis-m_terapis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Booking","singkat":"Booking","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan reservasi","ikon":"","nama":"Reservasi","singkat":"Reservasi","url":"m_reservasi-m_reservasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Reservasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Reservasi per Pelanggan","singkat":"Reservasi per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
