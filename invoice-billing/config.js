/* Konfigurasi Invoice dan Billing (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: invoice-billing.data.js. */
var appInfo = {
  "nama": "Invoice dan Billing",
  "organisasi": "Usaha Contoh",
  "deskripsi": "Buat invoice dengan rincian, kirim, tandai lunas, dan cetak.",
  "prefix": "invoicebilling",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 5, Bandung",
      "Telp 022-0000-1094 | invoicebilling@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Usaha Contoh",
    "email": "invoicebilling@example.com",
    "telepon": "0812-0000-1094",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_klien": {"tb":"klien","judul":"Klien","sub":"Data master klien","cols":["kode","nama","telepon","status","#n_invoice_klien"]},
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Data master produk","cols":["kode","nama","satuan","harga","status","#n_invoice_item_produk"]},
  "m_invoice": {"tb":"invoice","judul":"Invoice","sub":"Catatan invoice","cols":["nomor","tgl","nama","klien_id","status","#total_invoice"],"alur":["Draft","Terkirim","Lunas"],"anak":[{"tb":"invoice_item","cols":["produk_id","jumlah","harga","#jml_invoice_item"]}]}
};

var appHitung = {
  "jml_invoice_item": {"tb":"invoice_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_invoice": {"tb":"invoice","t":"Total","jumlah":{"tb":"invoice_item","kol":"#jml_invoice_item"}},
  "n_invoice_klien": {"tb":"klien","t":"Invoice","fmt":"angka","n":"invoice"},
  "n_invoice_item_produk": {"tb":"produk","t":"Rincian invoice","fmt":"angka","n":"invoice_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Invoice","tb":"invoice","meta":["nama","klien_id"],"catatan":["Dokumen ini dicetak dari aplikasi Invoice dan Billing."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"invoice_item","cols":["produk_id","jumlah","harga","#jml_invoice_item"]},"ringkas":["#total_invoice"],"terbilang":"#total_invoice","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Invoice per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"invoice","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_invoice"]],"chip":"status"},
  "rekap": {"judul":"Rekap Invoice per Klien","sub":"Jumlah per klien","tb":"invoice","per":"klien_id","pJudul":"Klien","kolom":[["Jumlah"],["Total","#total_invoice"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Invoice",
  "tunggu": "Draft",
  "tungguTeks": "belum dikirim",
  "slides": [
    {
      "kelas": "v0",
      "art": "card",
      "judul": "Invoice dan Billing",
      "teks": "Buat invoice dengan rincian, kirim, tandai lunas, dan cetak.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Invoice",
          "m_invoice-m_invoice"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Invoice",
      "judul": "Dari draft sampai lunas",
      "teks": "Catat invoice sekali, pantau di dashboard. Saat ini {tunggu} invoice berstatus draft.",
      "tombol": [
        [
          "Invoice",
          "m_invoice-m_invoice"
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
      "teks": "{klien} data klien dan {invoice} invoice tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Produk",
      "icon": "person",
      "tb": "produk"
    },
    {
      "nama": "Jumlah Invoice",
      "icon": "struk",
      "tb": "invoice"
    },
    {
      "nama": "Total Invoice",
      "icon": "koin",
      "tb": "invoice",
      "jumlah": "#total_invoice"
    }
  ],
  "kpi2": [
    {
      "nama": "Invoice Draft",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Invoice Terkirim",
      "icon": "process",
      "tb": "invoice",
      "saring": {
        "status": "Terkirim"
      }
    },
    {
      "nama": "Invoice Lunas",
      "icon": "check",
      "tb": "invoice",
      "saring": {
        "status": "Lunas"
      }
    }
  ],
  "bar": {
    "judul": "Invoice per Klien",
    "tb": "klien",
    "per": "nama",
    "jumlah": "#n_invoice_klien",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "invoice",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_invoice"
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
        "Invoice",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_klien-m_klien":"m_klien/m_klien/1","m_produk-m_produk":"m_produk/m_produk/1","m_invoice-m_invoice":"m_invoice/m_invoice/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master klien","ikon":"","nama":"Klien","singkat":"Klien","url":"m_klien-m_klien"},
    {"id":5,"parent_id":3,"deskripsi":"Data master produk","ikon":"","nama":"Produk","singkat":"Produk","url":"m_produk-m_produk"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"card","slot":4,"nama":"Invoice","singkat":"Invoice","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan invoice","ikon":"","nama":"Invoice","singkat":"Invoice","url":"m_invoice-m_invoice"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Invoice per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per klien","ikon":"","nama":"Rekap Invoice per Klien","singkat":"Invoice per Kl","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
