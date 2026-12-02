/* Konfigurasi Arisan dan Tabungan Kelompok (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: arisan.data.js. */
var appInfo = {
  "nama": "Arisan dan Tabungan Kelompok",
  "organisasi": "Kelompok Arisan",
  "deskripsi": "Peserta per kelompok arisan, setoran rutin, dan rekap per putaran.",
  "prefix": "arisan",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 48, Bandung",
      "Telp 022-0000-1137 | arisan@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kelompok Arisan",
    "email": "arisan@example.com",
    "telepon": "0812-0000-1137",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_arisan": {"tb":"arisan","judul":"Arisan","sub":"Data master arisan","cols":["kode","nama","status"]},
  "m_peserta": {"tb":"peserta","judul":"Peserta","sub":"Data master peserta","cols":["kode","nama","arisan_id","telepon","alamat","#n_setoran_peserta"]},
  "m_setoran": {"tb":"setoran","judul":"Setoran","sub":"Catatan setoran","cols":["nomor","tgl","nama","peserta_id","jenis","status"],"alur":["Dicatat","Lunas"]}
};

var appHitung = {
  "n_setoran_peserta": {"tb":"peserta","t":"Setoran","fmt":"angka","n":"setoran"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Setoran","tb":"setoran","meta":["nama","peserta_id","jenis"],"catatan":["Dokumen ini dicetak dari aplikasi Arisan dan Tabungan Kelompok."],"nomor":"nomor","tanggal":"tgl","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Setoran per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"setoran","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"},
  "rekap": {"judul":"Rekap Setoran per Peserta","sub":"Jumlah per peserta","tb":"setoran","per":"peserta_id","pJudul":"Peserta","kolom":[["Jumlah"],["Nominal","nominal"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Setoran",
  "tunggu": "Dicatat",
  "tungguTeks": "belum diverifikasi",
  "slides": [
    {
      "kelas": "v0",
      "art": "dompet",
      "judul": "Arisan dan Tabungan Kelompok",
      "teks": "Peserta per kelompok arisan, setoran rutin, dan rekap per putaran.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Setoran",
          "m_setoran-m_setoran"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Setoran",
      "judul": "Dari dicatat sampai lunas",
      "teks": "Catat setoran sekali, pantau di dashboard. Saat ini {tunggu} setoran berstatus dicatat.",
      "tombol": [
        [
          "Setoran",
          "m_setoran-m_setoran"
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
      "teks": "{arisan} data arisan dan {setoran} setoran tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Arisan",
          "m_arisan-m_arisan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Arisan",
      "icon": "database",
      "tb": "arisan"
    },
    {
      "nama": "Jumlah Peserta",
      "icon": "person",
      "tb": "peserta"
    },
    {
      "nama": "Jumlah Setoran",
      "icon": "struk",
      "tb": "setoran"
    },
    {
      "nama": "Total Nominal",
      "icon": "koin",
      "tb": "setoran",
      "jumlah": "nominal"
    }
  ],
  "kpi2": [
    {
      "nama": "Setoran Dicatat",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Setoran Lunas",
      "icon": "process",
      "tb": "setoran",
      "saring": {
        "status": "Lunas"
      }
    }
  ],
  "bar": {
    "judul": "Setoran per Peserta",
    "tb": "peserta",
    "per": "nama",
    "jumlah": "#n_setoran_peserta",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "setoran",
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
        "Arisan",
        "Data acuan aplikasi."
      ],
      [
        "Setoran",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_arisan-m_arisan":"m_arisan/m_arisan/1","m_peserta-m_peserta":"m_peserta/m_peserta/1","m_setoran-m_setoran":"m_setoran/m_setoran/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master arisan","ikon":"","nama":"Arisan","singkat":"Arisan","url":"m_arisan-m_arisan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master peserta","ikon":"","nama":"Peserta","singkat":"Peserta","url":"m_peserta-m_peserta"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"dompet","slot":4,"nama":"Setoran","singkat":"Setoran","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan setoran","ikon":"","nama":"Setoran","singkat":"Setoran","url":"m_setoran-m_setoran"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Setoran per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per peserta","ikon":"","nama":"Rekap Setoran per Peserta","singkat":"Setoran per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
