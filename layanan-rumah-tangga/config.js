/* Konfigurasi Layanan Rumah Tangga On-Demand (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: layanan-rumah-tangga.data.js. */
var appInfo = {
  "nama": "Layanan Rumah Tangga On-Demand",
  "organisasi": "Jasa Contoh",
  "deskripsi": "Penyedia jasa, pelanggan, dan pesanan per jam. Pencocokan otomatis belum ada; penugasan manual.",
  "prefix": "layananrumahtangga",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 41, Bandung",
      "Telp 022-0000-1130 | layananrumahtangga@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Jasa Contoh",
    "email": "layananrumahtangga@example.com",
    "telepon": "0812-0000-1130",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_penyedia": {"tb":"penyedia","judul":"Penyedia","sub":"Data master penyedia","cols":["kode","nama","kapasitas","tarif","status","#n_pesanan_penyedia"]},
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_pesanan_pelanggan"]},
  "m_pesanan": {"tb":"pesanan","judul":"Pesanan","sub":"Catatan pesanan","cols":["nomor","tgl","pelanggan_id","penyedia_id","#biaya","status"],"alur":["Dipesan","Berjalan","Selesai","Batal"]}
};

var appHitung = {
  "biaya": {"tb":"pesanan","t":"Biaya","kali":["jam","tarif"]},
  "n_pesanan_penyedia": {"tb":"penyedia","t":"Pesanan","fmt":"angka","n":"pesanan"},
  "n_pesanan_pelanggan": {"tb":"pelanggan","t":"Pesanan","fmt":"angka","n":"pesanan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pesanan","tb":"pesanan","meta":["nama","pelanggan_id","penyedia_id"],"catatan":["Dokumen ini dicetak dari aplikasi Layanan Rumah Tangga On-Demand."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pesanan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pesanan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pesanan per Pelanggan","sub":"Jumlah per pelanggan","tb":"pesanan","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pesanan",
  "tunggu": "Dipesan",
  "tungguTeks": "belum check-in",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "Layanan Rumah Tangga On-Demand",
      "teks": "Penyedia jasa, pelanggan, dan pesanan per jam. Pencocokan otomatis belum ada; penugasan manual.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pesanan",
          "m_pesanan-m_pesanan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pesanan",
      "judul": "Dari dipesan sampai batal",
      "teks": "Catat pesanan sekali, pantau di dashboard. Saat ini {tunggu} pesanan berstatus dipesan.",
      "tombol": [
        [
          "Pesanan",
          "m_pesanan-m_pesanan"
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
      "teks": "{penyedia} data penyedia dan {pesanan} pesanan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Penyedia",
          "m_penyedia-m_penyedia"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Penyedia",
      "icon": "database",
      "tb": "penyedia"
    },
    {
      "nama": "Jumlah Pelanggan",
      "icon": "person",
      "tb": "pelanggan"
    },
    {
      "nama": "Jumlah Pesanan",
      "icon": "struk",
      "tb": "pesanan"
    },
    {
      "nama": "Total Pesanan",
      "icon": "koin",
      "tb": "pesanan",
      "jumlah": "#biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Pesanan Dipesan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pesanan Berjalan",
      "icon": "process",
      "tb": "pesanan",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Pesanan Selesai",
      "icon": "check",
      "tb": "pesanan",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Pesanan Batal",
      "icon": "check",
      "tb": "pesanan",
      "saring": {
        "status": "Batal"
      }
    }
  ],
  "bar": {
    "judul": "Pesanan per Penyedia",
    "tb": "penyedia",
    "per": "nama",
    "jumlah": "#n_pesanan_penyedia",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pesanan",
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
        "Penyedia",
        "Data acuan aplikasi."
      ],
      [
        "Pesanan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_penyedia-m_penyedia":"m_penyedia/m_penyedia/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_pesanan-m_pesanan":"m_pesanan/m_pesanan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master penyedia","ikon":"","nama":"Penyedia","singkat":"Penyedia","url":"m_penyedia-m_penyedia"},
    {"id":5,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Pesanan","singkat":"Pesanan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pesanan","ikon":"","nama":"Pesanan","singkat":"Pesanan","url":"m_pesanan-m_pesanan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pesanan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Pesanan per Pelanggan","singkat":"Pesanan per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
