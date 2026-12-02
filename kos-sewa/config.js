/* Konfigurasi Manajemen Kos dan Sewa Properti (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kos-sewa.data.js. */
var appInfo = {
  "nama": "Manajemen Kos dan Sewa Properti",
  "organisasi": "Kos Contoh",
  "deskripsi": "Kamar per blok, penyewa, dan tagihan sewa bulanan atau tahunan.",
  "prefix": "kossewa",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 37, Bandung",
      "Telp 022-0000-1126 | kossewa@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kos Contoh",
    "email": "kossewa@example.com",
    "telepon": "0812-0000-1126",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_blok": {"tb":"blok","judul":"Blok","sub":"Data master blok","cols":["kode","nama","status"]},
  "m_kamar": {"tb":"kamar","judul":"Kamar","sub":"Data master kamar","cols":["kode","nama","blok_id","lokasi","status","#n_sewa_kamar"]},
  "m_sewa": {"tb":"sewa","judul":"Sewa","sub":"Catatan sewa","cols":["nomor","tgl","nama","kamar_id","jenis","status"],"alur":["Ditagih","Lunas"]}
};

var appHitung = {
  "n_sewa_kamar": {"tb":"kamar","t":"Sewa","fmt":"angka","n":"sewa"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Sewa","tb":"sewa","meta":["nama","kamar_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Kos dan Sewa Properti."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Sewa per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"sewa","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Sewa per Kamar","sub":"Jumlah per kamar","tb":"sewa","per":"kamar_id","pJudul":"Kamar","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Sewa",
  "tunggu": "Ditagih",
  "tungguTeks": "belum lunas",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "Manajemen Kos dan Sewa Properti",
      "teks": "Kamar per blok, penyewa, dan tagihan sewa bulanan atau tahunan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Sewa",
          "m_sewa-m_sewa"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Sewa",
      "judul": "Dari ditagih sampai lunas",
      "teks": "Catat sewa sekali, pantau di dashboard. Saat ini {tunggu} sewa berstatus ditagih.",
      "tombol": [
        [
          "Sewa",
          "m_sewa-m_sewa"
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
      "teks": "{blok} data blok dan {sewa} sewa tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Blok",
          "m_blok-m_blok"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Blok",
      "icon": "database",
      "tb": "blok"
    },
    {
      "nama": "Jumlah Kamar",
      "icon": "person",
      "tb": "kamar"
    },
    {
      "nama": "Jumlah Sewa",
      "icon": "struk",
      "tb": "sewa"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "sewa",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Sewa Ditagih",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Sewa Lunas",
      "icon": "process",
      "tb": "sewa",
      "saring": {
        "status": "Lunas"
      }
    }
  ],
  "bar": {
    "judul": "Sewa per Kamar",
    "tb": "kamar",
    "per": "nama",
    "jumlah": "#n_sewa_kamar",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "sewa",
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
        "Blok",
        "Data acuan aplikasi."
      ],
      [
        "Sewa",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_blok-m_blok":"m_blok/m_blok/1","m_kamar-m_kamar":"m_kamar/m_kamar/1","m_sewa-m_sewa":"m_sewa/m_sewa/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master blok","ikon":"","nama":"Blok","singkat":"Blok","url":"m_blok-m_blok"},
    {"id":5,"parent_id":3,"deskripsi":"Data master kamar","ikon":"","nama":"Kamar","singkat":"Kamar","url":"m_kamar-m_kamar"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Sewa","singkat":"Sewa","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan sewa","ikon":"","nama":"Sewa","singkat":"Sewa","url":"m_sewa-m_sewa"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Sewa per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per kamar","ikon":"","nama":"Rekap Sewa per Kamar","singkat":"Sewa per Kamar","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
