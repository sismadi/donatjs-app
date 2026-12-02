/* Konfigurasi Kontraktor dan Manajemen Konstruksi (RAB) (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: kontraktor-rab.data.js. */
var appInfo = {
  "nama": "Kontraktor dan Manajemen Konstruksi (RAB)",
  "organisasi": "Kontraktor Contoh",
  "deskripsi": "Material, klien, dan rencana anggaran biaya per proyek dengan total otomatis.",
  "prefix": "kontraktorrab",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 42, Bandung",
      "Telp 022-0000-1131 | kontraktorrab@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Kontraktor Contoh",
    "email": "kontraktorrab@example.com",
    "telepon": "0812-0000-1131",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_klien": {"tb":"klien","judul":"Klien","sub":"Data master klien","cols":["kode","nama","telepon","status","#n_rab_klien"]},
  "m_material": {"tb":"material","judul":"Material","sub":"Data master material","cols":["kode","nama","satuan","harga","status","#n_rab_item_material"]},
  "m_rab": {"tb":"rab","judul":"Rab","sub":"Catatan rab","cols":["nomor","tgl","nama","klien_id","status","#total_rab"],"alur":["Draft","Disetujui","Berjalan","Selesai"],"anak":[{"tb":"rab_item","cols":["material_id","jumlah","harga","#jml_rab_item"]}]}
};

var appHitung = {
  "jml_rab_item": {"tb":"rab_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_rab": {"tb":"rab","t":"Total","jumlah":{"tb":"rab_item","kol":"#jml_rab_item"}},
  "n_rab_klien": {"tb":"klien","t":"Rab","fmt":"angka","n":"rab"},
  "n_rab_item_material": {"tb":"material","t":"Rincian rab","fmt":"angka","n":"rab_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Rab","tb":"rab","meta":["nama","klien_id"],"catatan":["Dokumen ini dicetak dari aplikasi Kontraktor dan Manajemen Konstruksi (RAB)."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"rab_item","cols":["material_id","jumlah","harga","#jml_rab_item"]},"ringkas":["#total_rab"],"terbilang":"#total_rab","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Rab per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"rab","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_rab"]],"chip":"status"},
  "rekap": {"judul":"Rekap Rab per Klien","sub":"Jumlah per klien","tb":"rab","per":"klien_id","pJudul":"Klien","kolom":[["Jumlah"],["Total","#total_rab"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Rab",
  "tunggu": "Draft",
  "tungguTeks": "belum disetujui",
  "slides": [
    {
      "kelas": "v0",
      "art": "neraca",
      "judul": "Kontraktor dan Manajemen Konstruksi (RAB)",
      "teks": "Material, klien, dan rencana anggaran biaya per proyek dengan total otomatis.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Rab",
          "m_rab-m_rab"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Rab",
      "judul": "Dari draft sampai selesai",
      "teks": "Catat rab sekali, pantau di dashboard. Saat ini {tunggu} rab berstatus draft.",
      "tombol": [
        [
          "Rab",
          "m_rab-m_rab"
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
      "teks": "{klien} data klien dan {rab} rab tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Klien",
          "m_klien-m_klien"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Klien",
      "icon": "database",
      "tb": "klien"
    },
    {
      "nama": "Jumlah Material",
      "icon": "person",
      "tb": "material"
    },
    {
      "nama": "Jumlah Rab",
      "icon": "struk",
      "tb": "rab"
    },
    {
      "nama": "Total Rab",
      "icon": "koin",
      "tb": "rab",
      "jumlah": "#total_rab"
    }
  ],
  "kpi2": [
    {
      "nama": "Rab Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Rab Disetujui",
      "icon": "process",
      "tb": "rab",
      "saring": {
        "status": "Disetujui"
      }
    },
    {
      "nama": "Rab Berjalan",
      "icon": "check",
      "tb": "rab",
      "saring": {
        "status": "Berjalan"
      }
    },
    {
      "nama": "Rab Selesai",
      "icon": "check",
      "tb": "rab",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Rab per Klien",
    "tb": "klien",
    "per": "nama",
    "jumlah": "#n_rab_klien",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "rab",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_rab"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Klien",
        "Data acuan aplikasi."
      ],
      [
        "Rab",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_klien-m_klien":"m_klien/m_klien/1","m_material-m_material":"m_material/m_material/1","m_rab-m_rab":"m_rab/m_rab/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master klien","ikon":"","nama":"Klien","singkat":"Klien","url":"m_klien-m_klien"},
    {"id":5,"parent_id":3,"deskripsi":"Data master material","ikon":"","nama":"Material","singkat":"Material","url":"m_material-m_material"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"neraca","slot":4,"nama":"RAB","singkat":"RAB","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan rab","ikon":"","nama":"Rab","singkat":"Rab","url":"m_rab-m_rab"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Rab per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per klien","ikon":"","nama":"Rekap Rab per Klien","singkat":"Rab per Klien","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
