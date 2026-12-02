/* Konfigurasi Survey dan Form Builder (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: survey-form-builder.data.js. */
var appInfo = {
  "nama": "Survey dan Form Builder",
  "organisasi": "Lembaga Contoh",
  "deskripsi": "Daftar survei, respons masuk, validasi, dan rekap skor per survei. Pembuat pertanyaan dinamis belum ada di kit.",
  "prefix": "surveyformbuilder",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 33, Bandung",
      "Telp 022-0000-1122 | surveyformbuilder@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lembaga Contoh",
    "email": "surveyformbuilder@example.com",
    "telepon": "0812-0000-1122",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_survei": {"tb":"survei","judul":"Survei","sub":"Data master survei","cols":["kode","nama","status","#n_responden_survei"]},
  "m_responden": {"tb":"responden","judul":"Responden","sub":"Catatan responden","cols":["nomor","tgl","nama","survei_id","skor","status"],"alur":["Masuk","Valid"]}
};

var appHitung = {
  "n_responden_survei": {"tb":"survei","t":"Responden","fmt":"angka","n":"responden"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Responden","tb":"responden","meta":["nama","survei_id","skor"],"catatan":["Dokumen ini dicetak dari aplikasi Survey dan Form Builder."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Responden per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"responden","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Responden per Survei","sub":"Jumlah per survei","tb":"responden","per":"survei_id","pJudul":"Survei","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Responden",
  "tunggu": "Masuk",
  "tungguTeks": "belum divalidasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "check",
      "judul": "Survey dan Form Builder",
      "teks": "Daftar survei, respons masuk, validasi, dan rekap skor per survei. Pembuat pertanyaan dinamis belum ada di kit.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Responden",
          "m_responden-m_responden"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Responden",
      "judul": "Dari masuk sampai valid",
      "teks": "Catat responden sekali, pantau di dashboard. Saat ini {tunggu} responden berstatus masuk.",
      "tombol": [
        [
          "Responden",
          "m_responden-m_responden"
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
      "teks": "{survei} data survei dan {responden} responden tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Survei",
          "m_survei-m_survei"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Survei",
      "icon": "database",
      "tb": "survei"
    },
    {
      "nama": "Jumlah Responden",
      "icon": "struk",
      "tb": "responden"
    }
  ],
  "kpi2": [
    {
      "nama": "Responden Masuk",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Responden Valid",
      "icon": "process",
      "tb": "responden",
      "saring": {
        "status": "Valid"
      }
    }
  ],
  "bar": {
    "judul": "Responden per Survei",
    "tb": "survei",
    "per": "nama",
    "jumlah": "#n_responden_survei",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "responden",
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
        "Survei",
        "Data acuan aplikasi."
      ],
      [
        "Responden",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_survei-m_survei":"m_survei/m_survei/1","m_responden-m_responden":"m_responden/m_responden/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master survei","ikon":"","nama":"Survei","singkat":"Survei","url":"m_survei-m_survei"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"check","slot":4,"nama":"Survey","singkat":"Survey","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan responden","ikon":"","nama":"Responden","singkat":"Responden","url":"m_responden-m_responden"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Responden per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per survei","ikon":"","nama":"Rekap Responden per Survei","singkat":"Responden per ","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
