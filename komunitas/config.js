/* Konfigurasi Manajemen Komunitas (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: komunitas.data.js. */
var appInfo = {
  "nama": "Manajemen Komunitas",
  "organisasi": "Komunitas Contoh",
  "deskripsi": "Anggota per kelompok, kegiatan komunitas, dan biaya kegiatan.",
  "prefix": "komunitas",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 66, Bandung",
      "Telp 022-0000-1065 | komunitas@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Komunitas Contoh",
    "email": "komunitas@example.com",
    "telepon": "0812-0000-1065",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_kelompok": {"tb":"kelompok","judul":"Kelompok","sub":"Data master kelompok","cols":["kode","nama","status"]},
  "m_anggota": {"tb":"anggota","judul":"Anggota","sub":"Data master anggota","cols":["kode","nama","kelompok_id","telepon","alamat","#n_kegiatan_anggota"]},
  "m_kegiatan": {"tb":"kegiatan","judul":"Kegiatan","sub":"Catatan kegiatan","cols":["nomor","tgl","nama","anggota_id","jenis","status"],"alur":["Dicatat","Diverifikasi"]}
};

var appHitung = {
  "n_kegiatan_anggota": {"tb":"anggota","t":"Kegiatan","fmt":"angka","n":"kegiatan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Kegiatan","tb":"kegiatan","meta":["nama","anggota_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Komunitas."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Kegiatan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"kegiatan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"},
  "rekap": {"judul":"Rekap Kegiatan per Anggota","sub":"Jumlah per anggota","tb":"kegiatan","per":"anggota_id","pJudul":"Anggota","kolom":[["Jumlah"],["Biaya","biaya"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Kegiatan",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "person",
      "judul": "Manajemen Komunitas",
      "teks": "Anggota per kelompok, kegiatan komunitas, dan biaya kegiatan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Kegiatan",
          "m_kegiatan-m_kegiatan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Kegiatan",
      "judul": "Dari dicatat sampai diverifikasi",
      "teks": "Catat kegiatan sekali, pantau di dashboard. Saat ini {tunggu} kegiatan berstatus dicatat.",
      "tombol": [
        [
          "Kegiatan",
          "m_kegiatan-m_kegiatan"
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
      "teks": "{kelompok} data kelompok dan {kegiatan} kegiatan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Kelompok",
          "m_kelompok-m_kelompok"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Kelompok",
      "icon": "database",
      "tb": "kelompok"
    },
    {
      "nama": "Jumlah Anggota",
      "icon": "person",
      "tb": "anggota"
    },
    {
      "nama": "Jumlah Kegiatan",
      "icon": "struk",
      "tb": "kegiatan"
    },
    {
      "nama": "Total Biaya",
      "icon": "koin",
      "tb": "kegiatan",
      "jumlah": "biaya"
    }
  ],
  "kpi2": [
    {
      "nama": "Kegiatan Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Kegiatan Diverifikasi",
      "icon": "process",
      "tb": "kegiatan",
      "saring": {
        "status": "Diverifikasi"
      }
    }
  ],
  "bar": {
    "judul": "Kegiatan per Anggota",
    "tb": "anggota",
    "per": "nama",
    "jumlah": "#n_kegiatan_anggota",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "kegiatan",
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
        "Kelompok",
        "Data acuan aplikasi."
      ],
      [
        "Kegiatan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_kelompok-m_kelompok":"m_kelompok/m_kelompok/1","m_anggota-m_anggota":"m_anggota/m_anggota/1","m_kegiatan-m_kegiatan":"m_kegiatan/m_kegiatan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master kelompok","ikon":"","nama":"Kelompok","singkat":"Kelompok","url":"m_kelompok-m_kelompok"},
    {"id":5,"parent_id":3,"deskripsi":"Data master anggota","ikon":"","nama":"Anggota","singkat":"Anggota","url":"m_anggota-m_anggota"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"person","slot":4,"nama":"Kegiatan","singkat":"Kegiatan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan kegiatan","ikon":"","nama":"Kegiatan","singkat":"Kegiatan","url":"m_kegiatan-m_kegiatan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Kegiatan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per anggota","ikon":"","nama":"Rekap Kegiatan per Anggota","singkat":"Kegiatan per A","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
