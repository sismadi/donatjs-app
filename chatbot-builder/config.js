/* Konfigurasi Chatbot dan Customer Service Builder (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: chatbot-builder.data.js. */
var appInfo = {
  "nama": "Chatbot dan Customer Service Builder",
  "organisasi": "Tim Layanan",
  "deskripsi": "Skenario percakapan berbasis alur dengan langkah dan jawaban. Model bahasa dan penayangan bot butuh layanan eksternal.",
  "prefix": "chatbotbuilder",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 35, Bandung",
      "Telp 022-0000-1124 | chatbotbuilder@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Tim Layanan",
    "email": "chatbotbuilder@example.com",
    "telepon": "0812-0000-1124",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_topik": {"tb":"topik","judul":"Topik","sub":"Data master topik","cols":["kode","nama","status","#n_skenario_topik"]},
  "m_skenario": {"tb":"skenario","judul":"Skenario","sub":"Catatan skenario","cols":["nomor","tgl","nama","penulis","topik_id","status"],"alur":["Draf","Aktif"],"anak":[{"tb":"langkah","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_skenario_topik": {"tb":"topik","t":"Skenario","fmt":"angka","n":"skenario"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Skenario","tb":"skenario","meta":["nama","penulis","topik_id"],"catatan":["Dokumen ini dicetak dari aplikasi Chatbot dan Customer Service Builder."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"langkah","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Skenario per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"skenario","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Skenario per Topik","sub":"Jumlah per topik","tb":"skenario","per":"topik_id","pJudul":"Topik","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Skenario",
  "tunggu": "Draf",
  "tungguTeks": "masih draf",
  "slides": [
    {
      "kelas": "v0",
      "art": "envelope",
      "judul": "Chatbot dan Customer Service Builder",
      "teks": "Skenario percakapan berbasis alur dengan langkah dan jawaban. Model bahasa dan penayangan bot butuh layanan eksternal.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Skenario",
          "m_skenario-m_skenario"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Skenario",
      "judul": "Dari draf sampai aktif",
      "teks": "Catat skenario sekali, pantau di dashboard. Saat ini {tunggu} skenario berstatus draf.",
      "tombol": [
        [
          "Skenario",
          "m_skenario-m_skenario"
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
      "teks": "{topik} data topik dan {skenario} skenario tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Topik",
          "m_topik-m_topik"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Topik",
      "icon": "database",
      "tb": "topik"
    },
    {
      "nama": "Jumlah Skenario",
      "icon": "struk",
      "tb": "skenario"
    }
  ],
  "kpi2": [
    {
      "nama": "Skenario Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Skenario Aktif",
      "icon": "process",
      "tb": "skenario",
      "saring": {
        "status": "Aktif"
      }
    }
  ],
  "bar": {
    "judul": "Skenario per Topik",
    "tb": "topik",
    "per": "nama",
    "jumlah": "#n_skenario_topik",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "skenario",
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
        "Topik",
        "Data acuan aplikasi."
      ],
      [
        "Skenario",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_topik-m_topik":"m_topik/m_topik/1","m_skenario-m_skenario":"m_skenario/m_skenario/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master topik","ikon":"","nama":"Topik","singkat":"Topik","url":"m_topik-m_topik"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"envelope","slot":4,"nama":"Skenario","singkat":"Skenario","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan skenario","ikon":"","nama":"Skenario","singkat":"Skenario","url":"m_skenario-m_skenario"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Skenario per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per topik","ikon":"","nama":"Rekap Skenario per Topik","singkat":"Skenario per T","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
