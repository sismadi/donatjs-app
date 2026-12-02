/* Konfigurasi Persuratan dan Naskah Dinas (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: persuratan.data.js. */
var appInfo = {
  "nama": "Persuratan dan Naskah Dinas",
  "organisasi": "Sekretariat Contoh",
  "deskripsi": "Surat per jenis, disposisi, dan pengarsipan naskah dinas.",
  "prefix": "persuratan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 12, Bandung",
      "Telp 022-0000-1101 | persuratan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Sekretariat Contoh",
    "email": "persuratan@example.com",
    "telepon": "0812-0000-1101",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_jenis": {"tb":"jenis","judul":"Jenis","sub":"Data master jenis","cols":["kode","nama","status","#n_surat_jenis"]},
  "m_surat": {"tb":"surat","judul":"Surat","sub":"Catatan surat","cols":["nomor","tgl","nama","penulis","jenis_id","status"],"alur":["Draf","Dikirim","Diarsipkan"],"anak":[{"tb":"disposisi","cols":["tgl","oleh","isi"]}]}
};

var appHitung = {
  "n_surat_jenis": {"tb":"jenis","t":"Surat","fmt":"angka","n":"surat"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Surat","tb":"surat","meta":["nama","penulis","jenis_id"],"catatan":["Dokumen ini dicetak dari aplikasi Persuratan dan Naskah Dinas."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"disposisi","cols":["tgl","oleh","isi"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Surat per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"surat","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Surat per Jenis","sub":"Jumlah per jenis","tb":"surat","per":"jenis_id","pJudul":"Jenis","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Surat",
  "tunggu": "Draf",
  "tungguTeks": "belum dikirim",
  "slides": [
    {
      "kelas": "v0",
      "art": "envelope",
      "judul": "Persuratan dan Naskah Dinas",
      "teks": "Surat per jenis, disposisi, dan pengarsipan naskah dinas.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Surat",
          "m_surat-m_surat"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Surat",
      "judul": "Dari draf sampai diarsipkan",
      "teks": "Catat surat sekali, pantau di dashboard. Saat ini {tunggu} surat berstatus draf.",
      "tombol": [
        [
          "Surat",
          "m_surat-m_surat"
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
      "teks": "{jenis} data jenis dan {surat} surat tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Surat",
      "icon": "struk",
      "tb": "surat"
    }
  ],
  "kpi2": [
    {
      "nama": "Surat Draf",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Surat Dikirim",
      "icon": "process",
      "tb": "surat",
      "saring": {
        "status": "Dikirim"
      }
    },
    {
      "nama": "Surat Diarsipkan",
      "icon": "check",
      "tb": "surat",
      "saring": {
        "status": "Diarsipkan"
      }
    }
  ],
  "bar": {
    "judul": "Surat per Jenis",
    "tb": "jenis",
    "per": "nama",
    "jumlah": "#n_surat_jenis",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "surat",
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
        "Surat",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_jenis-m_jenis":"m_jenis/m_jenis/1","m_surat-m_surat":"m_surat/m_surat/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master jenis","ikon":"","nama":"Jenis","singkat":"Jenis","url":"m_jenis-m_jenis"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"envelope","slot":4,"nama":"Surat","singkat":"Surat","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan surat","ikon":"","nama":"Surat","singkat":"Surat","url":"m_surat-m_surat"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Surat per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per jenis","ikon":"","nama":"Rekap Surat per Jenis","singkat":"Surat per Jeni","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
