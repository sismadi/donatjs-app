/* Konfigurasi IoT Dashboard dan Smart Home (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: iot-dashboard.data.js. */
var appInfo = {
  "nama": "IoT Dashboard dan Smart Home (Pencatat)",
  "organisasi": "Rumah Contoh",
  "deskripsi": "Perangkat dan pembacaan yang dicatat manual. Koneksi MQTT/WebSocket belum ada.",
  "prefix": "iotdashboard",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 58, Bandung",
      "Telp 022-0000-1147 | iotdashboard@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Rumah Contoh",
    "email": "iotdashboard@example.com",
    "telepon": "0812-0000-1147",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status"]},
  "m_perangkat": {"tb":"perangkat","judul":"Perangkat","sub":"Data master perangkat","cols":["kode","nama","jenis_id","lokasi","status","#n_pembacaan_perangkat"]},
  "m_pembacaan": {"tb":"pembacaan","judul":"Pembacaan","sub":"Catatan pembacaan","cols":["nomor","tgl","nama","perangkat_id","jenis","status"],"alur":["Dicatat","Diverifikasi"]}
};

var appHitung = {
  "n_pembacaan_perangkat": {"tb":"perangkat","t":"Pembacaan","fmt":"angka","n":"pembacaan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pembacaan","tb":"pembacaan","meta":["nama","perangkat_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi IoT Dashboard dan Smart Home (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pembacaan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pembacaan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pembacaan per Perangkat","sub":"Jumlah per perangkat","tb":"pembacaan","per":"perangkat_id","pJudul":"Perangkat","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pembacaan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "process",
      "judul": "IoT Dashboard dan Smart Home (Pencatat)",
      "teks": "Perangkat dan pembacaan yang dicatat manual. Koneksi MQTT/WebSocket belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pembacaan",
          "m_pembacaan-m_pembacaan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pembacaan",
      "judul": "Dari dicatat sampai diverifikasi",
      "teks": "Catat pembacaan sekali, pantau di dashboard. Saat ini {tunggu} pembacaan berstatus dicatat.",
      "tombol": [
        [
          "Pembacaan",
          "m_pembacaan-m_pembacaan"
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
      "teks": "{jenis} data jenis dan {pembacaan} pembacaan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Jenis",
          "m_jenis-m_jenis"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Jenis",
      "icon": "database",
      "tb": "jenis"
    },
    {
      "nama": "Jumlah Perangkat",
      "icon": "person",
      "tb": "perangkat"
    },
    {
      "nama": "Jumlah Pembacaan",
      "icon": "struk",
      "tb": "pembacaan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "pembacaan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Pembacaan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pembacaan Diverifikasi",
      "icon": "process",
      "tb": "pembacaan",
      "saring": {
        "status": "Diverifikasi"
      }
    }
  ],
  "bar": {
    "judul": "Pembacaan per Perangkat",
    "tb": "perangkat",
    "per": "nama",
    "jumlah": "#n_pembacaan_perangkat",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pembacaan",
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
        "Jenis",
        "Data acuan aplikasi."
      ],
      [
        "Pembacaan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_perangkat-m_perangkat":"m_perangkat/m_perangkat/1","m_pembacaan-m_pembacaan":"m_pembacaan/m_pembacaan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":3,"deskripsi":"Data master perangkat","ikon":"","nama":"Perangkat","singkat":"Perangkat","url":"m_perangkat-m_perangkat"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"process","slot":4,"nama":"Pembacaan","singkat":"Pembacaan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pembacaan","ikon":"","nama":"Pembacaan","singkat":"Pembacaan","url":"m_pembacaan-m_pembacaan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pembacaan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per perangkat","ikon":"","nama":"Rekap Pembacaan per Perangkat","singkat":"Pembacaan per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
