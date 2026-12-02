/* Konfigurasi Social Media Scheduler (Perencana) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: social-scheduler.data.js. */
var appInfo = {
  "nama": "Social Media Scheduler (Perencana)",
  "organisasi": "Tim Konten",
  "deskripsi": "Akun media sosial dan jadwal posting. Penayangan otomatis lewat API platform belum ada; hanya perencanaan.",
  "prefix": "socialscheduler",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 28, Bandung",
      "Telp 022-0000-1117 | socialscheduler@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Konten",
    "email": "socialscheduler@example.com",
    "telepon": "0812-0000-1117",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_akun": {"tb":"akun","judul":"Akun","sub":"Data master akun","cols":["kode","nama","platform","status","#n_jadwal_akun"]},
  "m_jadwal": {"tb":"jadwal","judul":"Jadwal","sub":"Catatan jadwal","cols":["nomor","tgl","nama","akun_id","status"],"alur":["Draf","Terjadwal","Terbit"]}
};

var appHitung = {
  "n_jadwal_akun": {"tb":"akun","t":"Jadwal","fmt":"angka","n":"jadwal"}
};

var appCetak = {

};

var appLaporan = {
  "bulanan": {"judul":"Jadwal per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"jadwal","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Jadwal per Akun","sub":"Jumlah per akun","tb":"jadwal","per":"akun_id","pJudul":"Akun","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Jadwal",
  "tunggu": "Draf",
  "tungguTeks": "masih draf",
  "slides": [
    {
      "kelas": "v0",
      "art": "calendar",
      "judul": "Social Media Scheduler (Perencana)",
      "teks": "Akun media sosial dan jadwal posting. Penayangan otomatis lewat API platform belum ada; hanya perencanaan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Jadwal",
          "m_jadwal-m_jadwal"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Jadwal",
      "judul": "Dari draf sampai terbit",
      "teks": "Catat jadwal sekali, pantau di dashboard. Saat ini {tunggu} jadwal berstatus draf.",
      "tombol": [
        [
          "Jadwal",
          "m_jadwal-m_jadwal"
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
      "teks": "{akun} data akun dan {jadwal} jadwal tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Akun",
          "m_akun-m_akun"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Akun",
      "icon": "database",
      "tb": "akun"
    },
    {
      "nama": "Jumlah Jadwal",
      "icon": "struk",
      "tb": "jadwal"
    }
  ],
  "kpi2": [
    {
      "nama": "Jadwal Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Jadwal Terjadwal",
      "icon": "process",
      "tb": "jadwal",
      "saring": {
        "status": "Terjadwal"
      }
    },
    {
      "nama": "Jadwal Terbit",
      "icon": "check",
      "tb": "jadwal",
      "saring": {
        "status": "Terbit"
      }
    }
  ],
  "bar": {
    "judul": "Jadwal per Akun",
    "tb": "akun",
    "per": "nama",
    "jumlah": "#n_jadwal_akun",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "jadwal",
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
        "Akun",
        "Data acuan aplikasi."
      ],
      [
        "Jadwal",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_akun-m_akun":"m_akun/m_akun/1","m_jadwal-m_jadwal":"m_jadwal/m_jadwal/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master akun","ikon":"","nama":"Akun","singkat":"Akun","url":"m_akun-m_akun"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Jadwal","singkat":"Jadwal","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan jadwal","ikon":"","nama":"Jadwal","singkat":"Jadwal","url":"m_jadwal-m_jadwal"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Jadwal per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per akun","ikon":"","nama":"Rekap Jadwal per Akun","singkat":"Jadwal per Aku","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
