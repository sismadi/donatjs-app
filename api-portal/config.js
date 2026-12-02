/* Konfigurasi API Gateway dan Developer Portal (Dokumentasi) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: api-portal.data.js. */
var appInfo = {
  "nama": "API Gateway dan Developer Portal (Dokumentasi)",
  "organisasi": "Tim Platform",
  "deskripsi": "Portal dokumentasi API: kelompok API, endpoint, dan contoh. Gateway dan kunci API tidak termasuk.",
  "prefix": "apiportal",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 79, Bandung",
      "Telp 022-0000-1078 | apiportal@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Platform",
    "email": "apiportal@example.com",
    "telepon": "0812-0000-1078",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_api": {"tb":"api","judul":"Api","sub":"Data master api","cols":["kode","nama","status","#n_endpoint_api"]},
  "m_endpoint": {"tb":"endpoint","judul":"Endpoint","sub":"Catatan endpoint","cols":["nomor","tgl","nama","penulis","api_id","status"],"alur":["Draf","Terbit"],"anak":[{"tb":"contoh","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_endpoint_api": {"tb":"api","t":"Endpoint","fmt":"angka","n":"endpoint"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Endpoint","tb":"endpoint","meta":["nama","penulis","api_id"],"catatan":["Dokumen ini dicetak dari aplikasi API Gateway dan Developer Portal (Dokumentasi)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"contoh","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Endpoint per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"endpoint","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Endpoint per Api","sub":"Jumlah per api","tb":"endpoint","per":"api_id","pJudul":"Api","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Endpoint",
  "tunggu": "Draf",
  "tungguTeks": "belum terbit",
  "slides": [
    {
      "kelas": "v0",
      "art": "code",
      "judul": "API Gateway dan Developer Portal (Dokumentasi)",
      "teks": "Portal dokumentasi API: kelompok API, endpoint, dan contoh. Gateway dan kunci API tidak termasuk.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Endpoint",
          "m_endpoint-m_endpoint"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Endpoint",
      "judul": "Dari draf sampai terbit",
      "teks": "Catat endpoint sekali, pantau di dashboard. Saat ini {tunggu} endpoint berstatus draf.",
      "tombol": [
        [
          "Endpoint",
          "m_endpoint-m_endpoint"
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
      "teks": "{api} data api dan {endpoint} endpoint tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Api",
          "m_api-m_api"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Api",
      "icon": "database",
      "tb": "api"
    },
    {
      "nama": "Jumlah Endpoint",
      "icon": "struk",
      "tb": "endpoint"
    }
  ],
  "kpi2": [
    {
      "nama": "Endpoint Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Endpoint Terbit",
      "icon": "process",
      "tb": "endpoint",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Endpoint per Api",
    "tb": "api",
    "per": "nama",
    "jumlah": "#n_endpoint_api",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "endpoint",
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
        "Api",
        "Data acuan aplikasi."
      ],
      [
        "Endpoint",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_api-m_api":"m_api/m_api/1","m_endpoint-m_endpoint":"m_endpoint/m_endpoint/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master api","ikon":"","nama":"Api","singkat":"Api","url":"m_api-m_api"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"code","slot":4,"nama":"Dokumentasi","singkat":"Dokumentas","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan endpoint","ikon":"","nama":"Endpoint","singkat":"Endpoint","url":"m_endpoint-m_endpoint"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Endpoint per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per api","ikon":"","nama":"Rekap Endpoint per Api","singkat":"Endpoint per A","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
