/* Konfigurasi e-Procurement dan LPSE (Pencatat) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: e-procurement.data.js. */
var appInfo = {
  "nama": "e-Procurement dan LPSE (Pencatat)",
  "organisasi": "Pokja Contoh",
  "deskripsi": "Paket pengadaan, penyedia, dan penawaran sampai pemenang. Ketentuan regulasi pengadaan tidak dimodelkan.",
  "prefix": "eprocurement",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 14, Bandung",
      "Telp 022-0000-1103 | eprocurement@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pokja Contoh",
    "email": "eprocurement@example.com",
    "telepon": "0812-0000-1103",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_paket": {"tb":"paket","judul":"Paket","sub":"Data master paket","cols":["kode","nama","status"]},
  "m_penyedia": {"tb":"penyedia","judul":"Penyedia","sub":"Data master penyedia","cols":["kode","nama","paket_id","telepon","alamat","#n_penawaran_penyedia"]},
  "m_penawaran": {"tb":"penawaran","judul":"Penawaran","sub":"Catatan penawaran","cols":["nomor","tgl","nama","penyedia_id","jenis","status"],"alur":["Masuk","Evaluasi","Pemenang"]}
};

var appHitung = {
  "n_penawaran_penyedia": {"tb":"penyedia","t":"Penawaran","fmt":"angka","n":"penawaran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Penawaran","tb":"penawaran","meta":["nama","penyedia_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi e-Procurement dan LPSE (Pencatat)."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Penawaran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"penawaran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Harga","harga"]],"chip":"status"},
  "rekap": {"judul":"Rekap Penawaran per Penyedia","sub":"Jumlah per penyedia","tb":"penawaran","per":"penyedia_id","pJudul":"Penyedia","kolom":[["Jumlah"],["Harga","harga"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Penawaran",
  "tunggu": "Masuk",
  "tungguTeks": "belum dievaluasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "file",
      "judul": "e-Procurement dan LPSE (Pencatat)",
      "teks": "Paket pengadaan, penyedia, dan penawaran sampai pemenang. Ketentuan regulasi pengadaan tidak dimodelkan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Penawaran",
          "m_penawaran-m_penawaran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Penawaran",
      "judul": "Dari masuk sampai pemenang",
      "teks": "Catat penawaran sekali, pantau di dashboard. Saat ini {tunggu} penawaran berstatus masuk.",
      "tombol": [
        [
          "Penawaran",
          "m_penawaran-m_penawaran"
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
      "teks": "{paket} data paket dan {penawaran} penawaran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Paket",
          "m_paket-m_paket"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Paket",
      "icon": "database",
      "tb": "paket"
    },
    {
      "nama": "Jumlah Penyedia",
      "icon": "person",
      "tb": "penyedia"
    },
    {
      "nama": "Jumlah Penawaran",
      "icon": "struk",
      "tb": "penawaran"
    },
    {
      "nama": "Total Harga",
      "icon": "koin",
      "tb": "penawaran",
      "jumlah": "harga"
    }
  ],
  "kpi2": [
    {
      "nama": "Penawaran Masuk",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Penawaran Evaluasi",
      "icon": "process",
      "tb": "penawaran",
      "saring": {
        "status": "Evaluasi"
      }
    },
    {
      "nama": "Penawaran Pemenang",
      "icon": "check",
      "tb": "penawaran",
      "saring": {
        "status": "Pemenang"
      }
    }
  ],
  "bar": {
    "judul": "Penawaran per Penyedia",
    "tb": "penyedia",
    "per": "nama",
    "jumlah": "#n_penawaran_penyedia",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "penawaran",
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
        "Paket",
        "Data acuan aplikasi."
      ],
      [
        "Penawaran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_paket-m_paket":"m_paket/m_paket/1","m_penyedia-m_penyedia":"m_penyedia/m_penyedia/1","m_penawaran-m_penawaran":"m_penawaran/m_penawaran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master paket","ikon":"","nama":"Paket","singkat":"Paket","url":"m_paket-m_paket"},
    {"id":5,"parent_id":3,"deskripsi":"Data master penyedia","ikon":"","nama":"Penyedia","singkat":"Penyedia","url":"m_penyedia-m_penyedia"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"file","slot":4,"nama":"Penawaran","singkat":"Penawaran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan penawaran","ikon":"","nama":"Penawaran","singkat":"Penawaran","url":"m_penawaran-m_penawaran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Penawaran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per penyedia","ikon":"","nama":"Rekap Penawaran per Penyedia","singkat":"Penawaran per ","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
