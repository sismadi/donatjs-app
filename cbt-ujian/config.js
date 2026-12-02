/* Konfigurasi CBT dan Ujian Online (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: cbt-ujian.data.js. */
var appInfo = {
  "nama": "CBT dan Ujian Online",
  "organisasi": "Lembaga Contoh",
  "deskripsi": "Ujian, peserta, pencatatan hasil, dan nilai. Soal terenkripsi memakai modul LMS.",
  "prefix": "cbtujian",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 31, Bandung",
      "Telp 022-0000-1030 | cbtujian@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Lembaga Contoh",
    "email": "cbtujian@example.com",
    "telepon": "0812-0000-1030",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_ujian": {"tb":"ujian","judul":"Ujian","sub":"Data master ujian","cols":["kode","nama","status"]},
  "m_peserta": {"tb":"peserta","judul":"Peserta","sub":"Data master peserta","cols":["kode","nama","ujian_id","telepon","alamat","#n_hasil_peserta"]},
  "m_hasil": {"tb":"hasil","judul":"Hasil","sub":"Catatan hasil","cols":["nomor","tgl","nama","peserta_id","jenis","status"],"alur":["Terdaftar","Dinilai"]}
};

var appHitung = {
  "n_hasil_peserta": {"tb":"peserta","t":"Hasil","fmt":"angka","n":"hasil"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Hasil","tb":"hasil","meta":["nama","peserta_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi CBT dan Ujian Online."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Hasil per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"hasil","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"},
  "rekap": {"judul":"Rekap Hasil per Peserta","sub":"Jumlah per peserta","tb":"hasil","per":"peserta_id","pJudul":"Peserta","kolom":[["Jumlah"],["Skor","skor"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Hasil",
  "tunggu": "Terdaftar",
  "tungguTeks": "belum dinilai",
  "slides": [
    {
      "kelas": "v0",
      "art": "edu",
      "judul": "CBT dan Ujian Online",
      "teks": "Ujian, peserta, pencatatan hasil, dan nilai. Soal terenkripsi memakai modul LMS.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Hasil",
          "m_hasil-m_hasil"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Hasil",
      "judul": "Dari terdaftar sampai dinilai",
      "teks": "Catat hasil sekali, pantau di dashboard. Saat ini {tunggu} hasil berstatus terdaftar.",
      "tombol": [
        [
          "Hasil",
          "m_hasil-m_hasil"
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
      "teks": "{ujian} data ujian dan {hasil} hasil tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Ujian",
          "m_ujian-m_ujian"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Ujian",
      "icon": "database",
      "tb": "ujian"
    },
    {
      "nama": "Jumlah Peserta",
      "icon": "person",
      "tb": "peserta"
    },
    {
      "nama": "Jumlah Hasil",
      "icon": "struk",
      "tb": "hasil"
    },
    {
      "nama": "Total Skor",
      "icon": "koin",
      "tb": "hasil",
      "jumlah": "skor"
    }
  ],
  "kpi2": [
    {
      "nama": "Hasil Terdaftar",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Hasil Dinilai",
      "icon": "process",
      "tb": "hasil",
      "saring": {
        "status": "Dinilai"
      }
    }
  ],
  "bar": {
    "judul": "Hasil per Peserta",
    "tb": "peserta",
    "per": "nama",
    "jumlah": "#n_hasil_peserta",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "hasil",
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
        "Ujian",
        "Data acuan aplikasi."
      ],
      [
        "Hasil",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_ujian-m_ujian":"m_ujian/m_ujian/1","m_peserta-m_peserta":"m_peserta/m_peserta/1","m_hasil-m_hasil":"m_hasil/m_hasil/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master ujian","ikon":"","nama":"Ujian","singkat":"Ujian","url":"m_ujian-m_ujian"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peserta","ikon":"","nama":"Peserta","singkat":"Peserta","url":"m_peserta-m_peserta"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"edu","slot":4,"nama":"Hasil","singkat":"Hasil","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan hasil","ikon":"","nama":"Hasil","singkat":"Hasil","url":"m_hasil-m_hasil"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Hasil per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per peserta","ikon":"","nama":"Rekap Hasil per Peserta","singkat":"Hasil per Pese","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
