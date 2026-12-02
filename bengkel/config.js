/* Konfigurasi Bengkel dan Servis Kendaraan (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: bengkel.data.js. */
var appInfo = {
  "nama": "Bengkel dan Servis Kendaraan",
  "organisasi": "Bengkel Contoh",
  "deskripsi": "Order servis dengan suku cadang dan jasa, status pengerjaan, nota, dan rekap.",
  "prefix": "bengkel",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 39, Bandung",
      "Telp 022-0000-1128 | bengkel@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Bengkel Contoh",
    "email": "bengkel@example.com",
    "telepon": "0812-0000-1128",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_servis_pelanggan"]},
  "m_sparepart": {"tb":"sparepart","judul":"Sparepart","sub":"Data master sparepart","cols":["kode","nama","satuan","stok","harga","#n_servis_item_sparepart"]},
  "m_servis": {"tb":"servis","judul":"Servis","sub":"Catatan servis","cols":["nomor","tgl","nama","pelanggan_id","status","#total_servis"],"alur":["Antre","Dikerjakan","Selesai","Diambil"],"anak":[{"tb":"servis_item","cols":["sparepart_id","jumlah","harga","#jml_servis_item"]}]}
};

var appHitung = {
  "jml_servis_item": {"tb":"servis_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_servis": {"tb":"servis","t":"Total","jumlah":{"tb":"servis_item","kol":"#jml_servis_item"}},
  "n_servis_pelanggan": {"tb":"pelanggan","t":"Servis","fmt":"angka","n":"servis"},
  "n_servis_item_sparepart": {"tb":"sparepart","t":"Rincian servis","fmt":"angka","n":"servis_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Servis","tb":"servis","meta":["nama","pelanggan_id"],"catatan":["Dokumen ini dicetak dari aplikasi Bengkel dan Servis Kendaraan."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"servis_item","cols":["sparepart_id","jumlah","harga","#jml_servis_item"]},"ringkas":["#total_servis"],"terbilang":"#total_servis","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Servis per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"servis","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_servis"]],"chip":"status"},
  "rekap": {"judul":"Rekap Servis per Pelanggan","sub":"Jumlah per pelanggan","tb":"servis","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#total_servis"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Servis",
  "tunggu": "Antre",
  "tungguTeks": "belum dikerjakan",
  "slides": [
    {
      "kelas": "v0",
      "art": "setting",
      "judul": "Bengkel dan Servis Kendaraan",
      "teks": "Order servis dengan suku cadang dan jasa, status pengerjaan, nota, dan rekap.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Servis",
          "m_servis-m_servis"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Servis",
      "judul": "Dari antre sampai diambil",
      "teks": "Catat servis sekali, pantau di dashboard. Saat ini {tunggu} servis berstatus antre.",
      "tombol": [
        [
          "Servis",
          "m_servis-m_servis"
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
      "teks": "{pelanggan} data pelanggan dan {servis} servis tercatat. Rekap dibaca dari data yang sama.",
      "tombol": [
        [
          "Rekap",
          "lap-rekap"
        ],
        [
          "Pelanggan",
          "m_pelanggan-m_pelanggan"
        ]
      ]
    }
  ],
  "kpi": [
    {
      "nama": "Jumlah Pelanggan",
      "icon": "database",
      "tb": "pelanggan"
    },
    {
      "nama": "Jumlah Sparepart",
      "icon": "person",
      "tb": "sparepart"
    },
    {
      "nama": "Jumlah Servis",
      "icon": "struk",
      "tb": "servis"
    },
    {
      "nama": "Total Servis",
      "icon": "koin",
      "tb": "servis",
      "jumlah": "#total_servis"
    }
  ],
  "kpi2": [
    {
      "nama": "Servis Antre",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Servis Dikerjakan",
      "icon": "process",
      "tb": "servis",
      "saring": {
        "status": "Dikerjakan"
      }
    },
    {
      "nama": "Servis Selesai",
      "icon": "check",
      "tb": "servis",
      "saring": {
        "status": "Selesai"
      }
    },
    {
      "nama": "Servis Diambil",
      "icon": "check",
      "tb": "servis",
      "saring": {
        "status": "Diambil"
      }
    }
  ],
  "bar": {
    "judul": "Servis per Pelanggan",
    "tb": "pelanggan",
    "per": "nama",
    "jumlah": "#n_servis_pelanggan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "servis",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_servis"
    ]
  },
  "alur": {
    "judul": "Satu alur dari data ke laporan",
    "teks": "Setiap catatan dibuat sekali, lalu dipakai oleh cetak, laporan, dan dashboard.",
    "langkah": [
      [
        "Pelanggan",
        "Data acuan aplikasi."
      ],
      [
        "Servis",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_sparepart-m_sparepart":"m_sparepart/m_sparepart/1","m_servis-m_servis":"m_servis/m_servis/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master sparepart","ikon":"","nama":"Sparepart","singkat":"Sparepart","url":"m_sparepart-m_sparepart"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"setting","slot":4,"nama":"Servis","singkat":"Servis","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan servis","ikon":"","nama":"Servis","singkat":"Servis","url":"m_servis-m_servis"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Servis per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Servis per Pelanggan","singkat":"Servis per Pel","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
