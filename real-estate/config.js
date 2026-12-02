/* Konfigurasi Real Estate dan Listing Properti (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: real-estate.data.js. */
var appInfo = {
  "nama": "Real Estate dan Listing Properti",
  "organisasi": "Agen Contoh",
  "deskripsi": "Listing properti, agen, dan inkuiri calon pembeli sampai deal. SEO/SSR belum ada.",
  "prefix": "realestate",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 36, Bandung",
      "Telp 022-0000-1125 | realestate@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Agen Contoh",
    "email": "realestate@example.com",
    "telepon": "0812-0000-1125",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_agen": {"tb":"agen","judul":"Agen","sub":"Data master agen","cols":["kode","nama","telepon","status","#n_inkuiri_agen"]},
  "m_properti": {"tb":"properti","judul":"Properti","sub":"Data master properti","cols":["kode","nama","tipe","harga","status","#n_inkuiri_properti"]},
  "m_inkuiri": {"tb":"inkuiri","judul":"Inkuiri","sub":"Catatan inkuiri","cols":["nomor","tgl","nama","properti_id","agen_id","status"],"alur":["Baru","Survei","Deal"]}
};

var appHitung = {
  "n_inkuiri_agen": {"tb":"agen","t":"Inkuiri","fmt":"angka","n":"inkuiri"},
  "n_inkuiri_properti": {"tb":"properti","t":"Inkuiri","fmt":"angka","n":"inkuiri"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Inkuiri","tb":"inkuiri","meta":["nama","properti_id","agen_id"],"catatan":["Dokumen ini dicetak dari aplikasi Real Estate dan Listing Properti."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Inkuiri per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"inkuiri","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Inkuiri per Properti","sub":"Jumlah per properti","tb":"inkuiri","per":"properti_id","pJudul":"Properti","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Inkuiri",
  "tunggu": "Baru",
  "tungguTeks": "belum disurvei",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "Real Estate dan Listing Properti",
      "teks": "Listing properti, agen, dan inkuiri calon pembeli sampai deal. SEO/SSR belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Inkuiri",
          "m_inkuiri-m_inkuiri"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Inkuiri",
      "judul": "Dari baru sampai deal",
      "teks": "Catat inkuiri sekali, pantau di dashboard. Saat ini {tunggu} inkuiri berstatus baru.",
      "tombol": [
        [
          "Inkuiri",
          "m_inkuiri-m_inkuiri"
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
      "teks": "{agen} data agen dan {inkuiri} inkuiri tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Agen",
          "m_agen-m_agen"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Agen",
      "icon": "database",
      "tb": "agen"
    },
    {
      "nama": "Jumlah Properti",
      "icon": "person",
      "tb": "properti"
    },
    {
      "nama": "Jumlah Inkuiri",
      "icon": "struk",
      "tb": "inkuiri"
    }
  ],
  "kpi2": [
    {
      "nama": "Inkuiri Baru",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Inkuiri Survei",
      "icon": "process",
      "tb": "inkuiri",
      "saring": {
        "status": "Survei"
      }
    },
    {
      "nama": "Inkuiri Deal",
      "icon": "check",
      "tb": "inkuiri",
      "saring": {
        "status": "Deal"
      }
    }
  ],
  "bar": {
    "judul": "Inkuiri per Agen",
    "tb": "agen",
    "per": "nama",
    "jumlah": "#n_inkuiri_agen",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "inkuiri",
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
        "Agen",
        "Data acuan aplikasi."
      ],
      [
        "Inkuiri",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_agen-m_agen":"m_agen/m_agen/1","m_properti-m_properti":"m_properti/m_properti/1","m_inkuiri-m_inkuiri":"m_inkuiri/m_inkuiri/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master agen","ikon":"","nama":"Agen","singkat":"Agen","url":"m_agen-m_agen"},
    {"id":5,"parent_id":3,"deskripsi":"Data master properti","ikon":"","nama":"Properti","singkat":"Properti","url":"m_properti-m_properti"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Real","singkat":"Real","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan inkuiri","ikon":"","nama":"Inkuiri","singkat":"Inkuiri","url":"m_inkuiri-m_inkuiri"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Inkuiri per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per properti","ikon":"","nama":"Rekap Inkuiri per Properti","singkat":"Inkuiri per Pr","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
