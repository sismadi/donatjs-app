/* Konfigurasi Zakat, Infaq dan Wakaf (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: zakat-infaq-wakaf.data.js. */
var appInfo = {
  "nama": "Zakat, Infaq dan Wakaf",
  "organisasi": "Lembaga Amil Contoh",
  "deskripsi": "Muzaki per program, penerimaan zakat, infaq, wakaf, dan penyalurannya.",
  "prefix": "zakatinfaqwakaf",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 11, Bandung",
      "Telp 022-0000-1100 | zakatinfaqwakaf@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lembaga Amil Contoh",
    "email": "zakatinfaqwakaf@example.com",
    "telepon": "0812-0000-1100",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_program": {"tb":"program","judul":"Program","sub":"Data master program","cols":["kode","nama","status"]},
  "m_muzaki": {"tb":"muzaki","judul":"Muzaki","sub":"Data master muzaki","cols":["kode","nama","program_id","telepon","alamat","#n_penerimaan_muzaki"]},
  "m_penerimaan": {"tb":"penerimaan","judul":"Penerimaan","sub":"Catatan penerimaan","cols":["nomor","tgl","nama","muzaki_id","jenis","status"],"alur":["Diterima","Disalurkan"]}
};

var appHitung = {
  "n_penerimaan_muzaki": {"tb":"muzaki","t":"Penerimaan","fmt":"angka","n":"penerimaan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penerimaan","tb":"penerimaan","meta":["nama","muzaki_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Zakat, Infaq dan Wakaf."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penerimaan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penerimaan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penerimaan per Muzaki","sub":"Jumlah per muzaki","tb":"penerimaan","per":"muzaki_id","pJudul":"Muzaki","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penerimaan",
  "tunggu": "Diterima",
  "tungguTeks": "belum disalurkan",
  "slides": [
    {
      "kelas": "v0",
      "art": "dompet",
      "judul": "Zakat, Infaq dan Wakaf",
      "teks": "Muzaki per program, penerimaan zakat, infaq, wakaf, dan penyalurannya.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penerimaan",
          "m_penerimaan-m_penerimaan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Penerimaan",
      "judul": "Dari diterima sampai disalurkan",
      "teks": "Catat penerimaan sekali, pantau di dashboard. Saat ini {tunggu} penerimaan berstatus diterima.",
      "tombol": [
        [
          "Penerimaan",
          "m_penerimaan-m_penerimaan"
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
      "teks": "{program} data program dan {penerimaan} penerimaan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Program",
          "m_program-m_program"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Program",
      "icon": "database",
      "tb": "program"
    },
    {
      "nama": "Jumlah Muzaki",
      "icon": "person",
      "tb": "muzaki"
    },
    {
      "nama": "Jumlah Penerimaan",
      "icon": "struk",
      "tb": "penerimaan"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "penerimaan",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Penerimaan Diterima",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penerimaan Disalurkan",
      "icon": "process",
      "tb": "penerimaan",
      "saring": {
        "status": "Disalurkan"
      }
    }
  ],
  "bar": {
    "judul": "Penerimaan per Muzaki",
    "tb": "muzaki",
    "per": "nama",
    "jumlah": "#n_penerimaan_muzaki",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penerimaan",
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
        "Program",
        "Data acuan aplikasi."
      ],
      [
        "Penerimaan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_program-m_program":"m_program/m_program/1","m_muzaki-m_muzaki":"m_muzaki/m_muzaki/1","m_penerimaan-m_penerimaan":"m_penerimaan/m_penerimaan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master program","ikon":"","nama":"Program","singkat":"Program","url":"m_program-m_program"},
    {"id":5,"parent_id":3,"deskripsi":"Data master muzaki","ikon":"","nama":"Muzaki","singkat":"Muzaki","url":"m_muzaki-m_muzaki"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"dompet","slot":4,"nama":"Penerimaan","singkat":"Penerimaan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penerimaan","ikon":"","nama":"Penerimaan","singkat":"Penerimaan","url":"m_penerimaan-m_penerimaan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penerimaan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per muzaki","ikon":"","nama":"Rekap Penerimaan per Muzaki","singkat":"Penerimaan per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
