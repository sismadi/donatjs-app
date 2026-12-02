/* Konfigurasi Travel Planner (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: travel-planner.data.js. */
var appInfo = {
  "nama": "Travel Planner",
  "organisasi": "Pribadi",
  "deskripsi": "Susun rencana perjalanan, destinasi, dan pengeluaran selama perjalanan.",
  "prefix": "travelplanner",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 89, Bandung",
      "Telp 022-0000-1088 | travelplanner@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Pribadi",
    "email": "travelplanner@example.com",
    "telepon": "0812-0000-1088",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_destinasi": {"tb":"destinasi","judul":"Destinasi","sub":"Data master destinasi","cols":["kode","nama","kota","status","#n_perjalanan_destinasi"]},
  "m_perjalanan": {"tb":"perjalanan","judul":"Perjalanan","sub":"Catatan perjalanan","cols":["nomor","tgl","nama","destinasi_id","anggaran","#total_perjalanan","status"],"alur":["Rencana","Berangkat","Selesai"],"anak":[{"tb":"pengeluaran","cols":["nama","jumlah","harga","#jml_pengeluaran"]}]}
};

var appHitung = {
  "jml_pengeluaran": {"tb":"pengeluaran","t":"Subtotal","kali":["jumlah","harga"]},
  "total_perjalanan": {"tb":"perjalanan","t":"Total","jumlah":{"tb":"pengeluaran","kol":"#jml_pengeluaran"}},
  "n_perjalanan_destinasi": {"tb":"destinasi","t":"Perjalanan","fmt":"angka","n":"perjalanan"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Perjalanan","tb":"perjalanan","meta":["nama","destinasi_id"],"catatan":["Dokumen ini dicetak dari aplikasi Travel Planner."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"pengeluaran","cols":["nama","jumlah","harga","#jml_pengeluaran"]},"ringkas":["#total_perjalanan"],"terbilang":"#total_perjalanan","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Perjalanan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"perjalanan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_perjalanan"]],"chip":"status"},
  "rekap": {"judul":"Rekap Perjalanan per Destinasi","sub":"Jumlah per destinasi","tb":"perjalanan","per":"destinasi_id","pJudul":"Destinasi","kolom":[["Jumlah"],["Total","#total_perjalanan"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Perjalanan",
  "tunggu": "Rencana",
  "tungguTeks": "masih rencana",
  "slides": [
    {
      "kelas": "v0",
      "art": "geo",
      "judul": "Travel Planner",
      "teks": "Susun rencana perjalanan, destinasi, dan pengeluaran selama perjalanan.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Perjalanan",
          "m_perjalanan-m_perjalanan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Perjalanan",
      "judul": "Dari rencana sampai selesai",
      "teks": "Catat perjalanan sekali, pantau di dashboard. Saat ini {tunggu} perjalanan berstatus rencana.",
      "tombol": [
        [
          "Perjalanan",
          "m_perjalanan-m_perjalanan"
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
      "teks": "{destinasi} data destinasi dan {perjalanan} perjalanan tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Destinasi",
          "m_destinasi-m_destinasi"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Destinasi",
      "icon": "database",
      "tb": "destinasi"
    },
    {
      "nama": "Jumlah Perjalanan",
      "icon": "struk",
      "tb": "perjalanan"
    },
    {
      "nama": "Total Perjalanan",
      "icon": "koin",
      "tb": "perjalanan",
      "jumlah": "#total_perjalanan"
    }
  ],
  "kpi2": [
    {
      "nama": "Perjalanan Rencana",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Perjalanan Berangkat",
      "icon": "process",
      "tb": "perjalanan",
      "saring": {
        "status": "Berangkat"
      }
    },
    {
      "nama": "Perjalanan Selesai",
      "icon": "check",
      "tb": "perjalanan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Perjalanan per Destinasi",
    "tb": "destinasi",
    "per": "nama",
    "jumlah": "#n_perjalanan_destinasi",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "perjalanan",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_perjalanan"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Destinasi",
        "Data acuan aplikasi."
      ],
      [
        "Perjalanan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_destinasi-m_destinasi":"m_destinasi/m_destinasi/1","m_perjalanan-m_perjalanan":"m_perjalanan/m_perjalanan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master destinasi","ikon":"","nama":"Destinasi","singkat":"Destinasi","url":"m_destinasi-m_destinasi"},
    {"id":5,"parent_id":0,"deskripsi":"","ikon":"geo","slot":4,"nama":"Perjalanan","singkat":"Perjalanan","url":""},
    {"id":6,"parent_id":5,"deskripsi":"Catatan perjalanan","ikon":"","nama":"Perjalanan","singkat":"Perjalanan","url":"m_perjalanan-m_perjalanan"},
    {"id":7,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":8,"parent_id":7,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Perjalanan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":9,"parent_id":7,"deskripsi":"Jumlah per destinasi","ikon":"","nama":"Rekap Perjalanan per Destinasi","singkat":"Perjalanan per","url":"lap-rekap"},
    {"id":10,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
