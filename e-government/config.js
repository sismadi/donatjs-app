/* Konfigurasi E-Government dan SPBE (Layanan) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: e-government.data.js. */
var appInfo = {
  "nama": "E-Government dan SPBE (Layanan)",
  "organisasi": "Pemda Contoh",
  "deskripsi": "Layanan satu instansi: permohonan, prioritas, dan tindak lanjut. Integrasi lintas instansi belum ada.",
  "prefix": "egovernment",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 42, Bandung",
      "Telp 022-0000-1041 | egovernment@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pemda Contoh",
    "email": "egovernment@example.com",
    "telepon": "0812-0000-1041",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_instansi": {"tb":"instansi","judul":"Instansi","sub":"Data master instansi","cols":["kode","nama","status","#n_layanan_instansi"]},
  "m_layanan": {"tb":"layanan","judul":"Layanan","sub":"Catatan layanan","cols":["nomor","tgl","nama","pengaju","instansi_id","status"],"alur":["Diajukan","Diproses","Selesai"],"anak":[{"tb":"tindak_layanan","cols":["tgl","nama","petugas"]}]}
};

var appHitung = {
  "n_layanan_instansi": {"tb":"instansi","t":"Layanan","fmt":"angka","n":"layanan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Layanan","tb":"layanan","meta":["nama","pengaju","instansi_id"],"catatan":["Dokumen ini dicetak dari aplikasi E-Government dan SPBE (Layanan)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"tindak_layanan","cols":["tgl","nama","petugas"]},"ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Layanan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"layanan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"]],"chip":"status"},
  "rekap": {"judul":"Rekap Layanan per Instansi","sub":"Jumlah per instansi","tb":"layanan","per":"instansi_id","pJudul":"Instansi","kolom":[["Jumlah"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Layanan",
  "tunggu": "Diajukan",
  "tungguTeks": "belum diproses",
  "slides": [
    {
      "kelas": "v0",
      "art": "house",
      "judul": "E-Government dan SPBE (Layanan)",
      "teks": "Layanan satu instansi: permohonan, prioritas, dan tindak lanjut. Integrasi lintas instansi belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Layanan",
          "m_layanan-m_layanan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Layanan",
      "judul": "Dari diajukan sampai selesai",
      "teks": "Catat layanan sekali, pantau di dashboard. Saat ini {tunggu} layanan berstatus diajukan.",
      "tombol": [
        [
          "Layanan",
          "m_layanan-m_layanan"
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
      "teks": "{instansi} data instansi dan {layanan} layanan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Instansi",
          "m_instansi-m_instansi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Instansi",
      "icon": "database",
      "tb": "instansi"
    },
    {
      "nama": "Jumlah Layanan",
      "icon": "struk",
      "tb": "layanan"
    }
  ],
  "kpi2": [
    {
      "nama": "Layanan Diajukan",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Layanan Diproses",
      "icon": "process",
      "tb": "layanan",
      "saring": {
        "status": "Diproses"
      }
    },
    {
      "nama": "Layanan Selesai",
      "icon": "check",
      "tb": "layanan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Layanan per Instansi",
    "tb": "instansi",
    "per": "nama",
    "jumlah": "#n_layanan_instansi",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "layanan",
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
        "Instansi",
        "Data acuan aplikasi."
      ],
      [
        "Layanan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_instansi-m_instansi":"m_instansi/m_instansi/1","m_layanan-m_layanan":"m_layanan/m_layanan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master instansi","ikon":"","nama":"Instansi","singkat":"Instansi","url":"m_instansi-m_instansi"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"house","slot":4,"nama":"Layanan","singkat":"Layanan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan layanan","ikon":"","nama":"Layanan","singkat":"Layanan","url":"m_layanan-m_layanan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Layanan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per instansi","ikon":"","nama":"Rekap Layanan per Instansi","singkat":"Layanan per In","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
