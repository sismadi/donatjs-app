/* Konfigurasi Manajemen Event (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: manajemen-event.data.js. */
var appInfo = {
  "nama": "Manajemen Event",
  "organisasi": "Panitia Contoh",
  "deskripsi": "Acara, peserta, registrasi tiket, dan check-in kehadiran.",
  "prefix": "manajemenevent",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 69, Bandung",
      "Telp 022-0000-1068 | manajemenevent@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Panitia Contoh",
    "email": "manajemenevent@example.com",
    "telepon": "0812-0000-1068",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_acara": {"tb":"acara","judul":"Acara","sub":"Data master acara","cols":["kode","nama","status"]},
  "m_peserta": {"tb":"peserta","judul":"Peserta","sub":"Data master peserta","cols":["kode","nama","acara_id","telepon","alamat","#n_registrasi_peserta"]},
  "m_registrasi": {"tb":"registrasi","judul":"Registrasi","sub":"Catatan registrasi","cols":["nomor","tgl","nama","peserta_id","jenis","status"],"alur":["Terdaftar","Hadir"]}
};

var appHitung = {
  "n_registrasi_peserta": {"tb":"peserta","t":"Registrasi","fmt":"angka","n":"registrasi"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Registrasi","tb":"registrasi","meta":["nama","peserta_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Manajemen Event."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Registrasi per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"registrasi","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Tiket","tiket"]],"chip":"status"},
  "rekap": {"judul":"Rekap Registrasi per Peserta","sub":"Jumlah per peserta","tb":"registrasi","per":"peserta_id","pJudul":"Peserta","kolom":[["Jumlah"],["Tiket","tiket"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Registrasi",
  "tunggu": "Terdaftar",
  "tungguTeks": "belum hadir",
  "slides": [
    {
      "kelas": "v0",
      "art": "calendar",
      "judul": "Manajemen Event",
      "teks": "Acara, peserta, registrasi tiket, dan check-in kehadiran.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Registrasi",
          "m_registrasi-m_registrasi"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Registrasi",
      "judul": "Dari terdaftar sampai hadir",
      "teks": "Catat registrasi sekali, pantau di dashboard. Saat ini {tunggu} registrasi berstatus terdaftar.",
      "tombol": [
        [
          "Registrasi",
          "m_registrasi-m_registrasi"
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
      "teks": "{acara} data acara dan {registrasi} registrasi tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Acara",
          "m_acara-m_acara"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Acara",
      "icon": "database",
      "tb": "acara"
    },
    {
      "nama": "Jumlah Peserta",
      "icon": "person",
      "tb": "peserta"
    },
    {
      "nama": "Jumlah Registrasi",
      "icon": "struk",
      "tb": "registrasi"
    },
    {
      "nama": "Total Tiket",
      "icon": "koin",
      "tb": "registrasi",
      "jumlah": "tiket"
    }
  ],
  "kpi2": [
    {
      "nama": "Registrasi Terdaftar",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Registrasi Hadir",
      "icon": "process",
      "tb": "registrasi",
      "saring": {
        "status": "Hadir"
      }
    }
  ],
  "bar": {
    "judul": "Registrasi per Peserta",
    "tb": "peserta",
    "per": "nama",
    "jumlah": "#n_registrasi_peserta",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "registrasi",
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
        "Acara",
        "Data acuan aplikasi."
      ],
      [
        "Registrasi",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_acara-m_acara":"m_acara/m_acara/1","m_peserta-m_peserta":"m_peserta/m_peserta/1","m_registrasi-m_registrasi":"m_registrasi/m_registrasi/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master acara","ikon":"","nama":"Acara","singkat":"Acara","url":"m_acara-m_acara"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peserta","ikon":"","nama":"Peserta","singkat":"Peserta","url":"m_peserta-m_peserta"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"calendar","slot":4,"nama":"Registrasi","singkat":"Registrasi","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan registrasi","ikon":"","nama":"Registrasi","singkat":"Registrasi","url":"m_registrasi-m_registrasi"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Registrasi per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per peserta","ikon":"","nama":"Rekap Registrasi per Peserta","singkat":"Registrasi per","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
