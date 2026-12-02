/* Konfigurasi Smart City Dashboard (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: smart-city.data.js. */
var appInfo = {
  "nama": "Smart City Dashboard",
  "organisasi": "Pemkot Contoh",
  "deskripsi": "Titik pantau per sektor dan laporan kondisi. Prototipe dashboard; integrasi sensor tidak termasuk.",
  "prefix": "smartcity",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 50, Bandung",
      "Telp 022-0000-1049 | smartcity@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemkot Contoh",
    "email": "smartcity@example.com",
    "telepon": "0812-0000-1049",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_sektor": {"tb":"sektor","judul":"Sektor","sub":"Data master sektor","cols":["kode","nama","status"]},
  "m_titik": {"tb":"titik","judul":"Titik","sub":"Data master titik","cols":["kode","nama","sektor_id","lokasi","status","#n_laporan_titik"]},
  "m_laporan": {"tb":"laporan","judul":"Laporan","sub":"Catatan laporan","cols":["nomor","tgl","nama","titik_id","jenis","status"],"alur":["Baru","Ditangani","Selesai"]}
};

var appHitung = {
  "n_laporan_titik": {"tb":"titik","t":"Laporan","fmt":"angka","n":"laporan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Laporan","tb":"laporan","meta":["nama","titik_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Smart City Dashboard."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Laporan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"laporan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Laporan per Titik","sub":"Jumlah per titik","tb":"laporan","per":"titik_id","pJudul":"Titik","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Laporan",
  "tunggu": "Baru",
  "tungguTeks": "belum ditangani",
  "slides": [
    {
      "kelas": "v0",
      "art": "chart",
      "judul": "Smart City Dashboard",
      "teks": "Titik pantau per sektor dan laporan kondisi. Prototipe dashboard; integrasi sensor tidak termasuk.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Laporan",
          "m_laporan-m_laporan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Laporan",
      "judul": "Dari baru sampai selesai",
      "teks": "Catat laporan sekali, pantau di dashboard. Saat ini {tunggu} laporan berstatus baru.",
      "tombol": [
        [
          "Laporan",
          "m_laporan-m_laporan"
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
      "teks": "{sektor} data sektor dan {laporan} laporan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Sektor",
          "m_sektor-m_sektor"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Sektor",
      "icon": "database",
      "tb": "sektor"
    },
    {
      "nama": "Jumlah Titik",
      "icon": "person",
      "tb": "titik"
    },
    {
      "nama": "Jumlah Laporan",
      "icon": "struk",
      "tb": "laporan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "laporan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Laporan Baru",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Laporan Ditangani",
      "icon": "process",
      "tb": "laporan",
      "saring": {
        "status": "Ditangani"
      }
    },
    {
      "nama": "Laporan Selesai",
      "icon": "check",
      "tb": "laporan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Laporan per Titik",
    "tb": "titik",
    "per": "nama",
    "jumlah": "#n_laporan_titik",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "laporan",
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
        "Sektor",
        "Data acuan aplikasi."
      ],
      [
        "Laporan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_sektor-m_sektor":"m_sektor/m_sektor/1","m_titik-m_titik":"m_titik/m_titik/1","m_laporan-m_laporan":"m_laporan/m_laporan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master sektor","ikon":"","nama":"Sektor","singkat":"Sektor","url":"m_sektor-m_sektor"},
    {"id":5,"parent_id":3,"deskripsi":"Data master titik","ikon":"","nama":"Titik","singkat":"Titik","url":"m_titik-m_titik"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan laporan","ikon":"","nama":"Laporan","singkat":"Laporan","url":"m_laporan-m_laporan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Laporan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per titik","ikon":"","nama":"Rekap Laporan per Titik","singkat":"Laporan per Ti","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
