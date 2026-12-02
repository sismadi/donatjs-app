/* Konfigurasi E-commerce (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, prefix localStorage, kop cetak, profil. appModul = halaman daftar (crud.js). appHitung = kolom hitung (hitung.js).
   appCetak = dokumen cetak. appLaporan = laporan. appBeranda = landing, dashboard, notifikasi. menuData = menu dan rute. Skema: e-commerce.data.js. */
var appInfo = {
  "nama": "E-commerce",
  "organisasi": "Toko Online Contoh",
  "deskripsi": "Katalog produk, pesanan beralur, dan nota. Pembayaran online dan SSR/SEO belum ada.",
  "prefix": "ecommerce",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": [
      "Jl. Contoh No. 14, Bandung",
      "Telp 022-0000-1013 | ecommerce@example.com"
    ]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Petugas",
    "peran": "Administrator",
    "unit": "Toko Online Contoh",
    "email": "ecommerce@example.com",
    "telepon": "0812-0000-1013",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data master pelanggan","cols":["kode","nama","telepon","status","#n_pesanan_pelanggan"]},
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Data master produk","cols":["kode","nama","satuan","stok","harga","#n_pesanan_item_produk"]},
  "m_pesanan": {"tb":"pesanan","judul":"Pesanan","sub":"Catatan pesanan","cols":["nomor","tgl","nama","pelanggan_id","status","#total_pesanan"],"alur":["Baru","Dibayar","Dikirim","Selesai"],"anak":[{"tb":"pesanan_item","cols":["produk_id","jumlah","harga","#jml_pesanan_item"]}]}
};

var appHitung = {
  "jml_pesanan_item": {"tb":"pesanan_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total_pesanan": {"tb":"pesanan","t":"Total","jumlah":{"tb":"pesanan_item","kol":"#jml_pesanan_item"}},
  "n_pesanan_pelanggan": {"tb":"pelanggan","t":"Pesanan","fmt":"angka","n":"pesanan"},
  "n_pesanan_item_produk": {"tb":"produk","t":"Rincian pesanan","fmt":"angka","n":"pesanan_item"}
};

var appCetak = {
  "bukti": {"judul":"Bukti Pesanan","tb":"pesanan","meta":["nama","pelanggan_id"],"catatan":["Dokumen ini dicetak dari aplikasi E-commerce."],"nomor":"nomor","tanggal":"tgl","anak":{"tb":"pesanan_item","cols":["produk_id","jumlah","harga","#jml_pesanan_item"]},"ringkas":["#total_pesanan"],"terbilang":"#total_pesanan","ttd":[["Petugas","",""],["Penerima","",""]]}
};

var appLaporan = {
  "bulanan": {"judul":"Pesanan per Bulan","sub":"Jumlah per bulan; chip memilih status","tb":"pesanan","per":"tgl","pJudul":"Bulan","kolom":[["Jumlah"],["Total","#total_pesanan"]],"chip":"status"},
  "rekap": {"judul":"Rekap Pesanan per Pelanggan","sub":"Jumlah per pelanggan","tb":"pesanan","per":"pelanggan_id","pJudul":"Pelanggan","kolom":[["Jumlah"],["Total","#total_pesanan"]],"chip":"status"}
};

var appBeranda = {
  "istilah": "Pesanan",
  "tunggu": "Baru",
  "tungguTeks": "belum dibayar",
  "slides": [
    {
      "kelas": "v0",
      "art": "cart",
      "judul": "E-commerce",
      "teks": "Katalog produk, pesanan beralur, dan nota. Pembayaran online dan SSR/SEO belum ada.",
      "tombol": [
        [
          "Buka Dashboard",
          "dashboard"
        ],
        [
          "Pesanan",
          "m_pesanan-m_pesanan"
        ]
      ]
    },
    {
      "kelas": "v1",
      "art": "struk",
      "pill": "Pesanan",
      "judul": "Dari baru sampai selesai",
      "teks": "Catat pesanan sekali, pantau di dashboard. Saat ini {tunggu} pesanan berstatus baru.",
      "tombol": [
        [
          "Pesanan",
          "m_pesanan-m_pesanan"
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
      "teks": "{pelanggan} data pelanggan dan {pesanan} pesanan tercatat. Rekap dibaca dari data yang sama.",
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
      "nama": "Jumlah Produk",
      "icon": "person",
      "tb": "produk"
    },
    {
      "nama": "Jumlah Pesanan",
      "icon": "struk",
      "tb": "pesanan"
    },
    {
      "nama": "Total Pesanan",
      "icon": "koin",
      "tb": "pesanan",
      "jumlah": "#total_pesanan"
    }
  ],
  "kpi2": [
    {
      "nama": "Pesanan Baru",
      "icon": "bel",
      "tunggu": 1
    },
    {
      "nama": "Pesanan Dibayar",
      "icon": "process",
      "tb": "pesanan",
      "saring": {
        "status": "Dibayar"
      }
    },
    {
      "nama": "Pesanan Dikirim",
      "icon": "check",
      "tb": "pesanan",
      "saring": {
        "status": "Dikirim"
      }
    },
    {
      "nama": "Pesanan Selesai",
      "icon": "check",
      "tb": "pesanan",
      "saring": {
        "status": "Selesai"
      }
    }
  ],
  "bar": {
    "judul": "Pesanan per Pelanggan",
    "tb": "pelanggan",
    "per": "nama",
    "jumlah": "#n_pesanan_pelanggan",
    "bagi": 1,
    "satuan": "catatan"
  },
  "terbaru": {
    "tb": "pesanan",
    "tgl": "tgl",
    "kolom": [
      "nomor",
      "tgl",
      "nama",
      "#total_pesanan"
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
        "Pesanan",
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
  "rute": {"beranda":"beranda/beranda/1","dashboard":"beranda/dashboard/1","profil":"beranda/profil/1","m_pelanggan-m_pelanggan":"m_pelanggan/m_pelanggan/1","m_produk-m_produk":"m_produk/m_produk/1","m_pesanan-m_pesanan":"m_pesanan/m_pesanan/1","lap-bulanan":"lap/bulanan/semua","lap-rekap":"lap/rekap/semua"},
  "nav": [
    {"id":1,"parent_id":0,"deskripsi":"","ikon":"house","slot":1,"nama":"Beranda","singkat":"Beranda","url":"beranda"},
    {"id":2,"parent_id":0,"deskripsi":"Ringkasan data","ikon":"menu","slot":3,"nama":"Dashboard","singkat":"Dashboard","url":"dashboard"},
    {"id":3,"parent_id":0,"deskripsi":"","ikon":"database","slot":2,"nama":"Data Master","singkat":"Master","url":""},
    {"id":4,"parent_id":3,"deskripsi":"Data master pelanggan","ikon":"","nama":"Pelanggan","singkat":"Pelanggan","url":"m_pelanggan-m_pelanggan"},
    {"id":5,"parent_id":3,"deskripsi":"Data master produk","ikon":"","nama":"Produk","singkat":"Produk","url":"m_produk-m_produk"},
    {"id":6,"parent_id":0,"deskripsi":"","ikon":"cart","slot":4,"nama":"Pesanan","singkat":"Pesanan","url":""},
    {"id":7,"parent_id":6,"deskripsi":"Catatan pesanan","ikon":"","nama":"Pesanan","singkat":"Pesanan","url":"m_pesanan-m_pesanan"},
    {"id":8,"parent_id":0,"deskripsi":"","ikon":"chart","slot":4,"nama":"Laporan","singkat":"Laporan","url":""},
    {"id":9,"parent_id":8,"deskripsi":"Jumlah per bulan; chip memilih status","ikon":"","nama":"Pesanan per Bulan","singkat":"Bulan","url":"lap-bulanan"},
    {"id":10,"parent_id":8,"deskripsi":"Jumlah per pelanggan","ikon":"","nama":"Rekap Pesanan per Pelanggan","singkat":"Pesanan per Pe","url":"lap-rekap"},
    {"id":11,"parent_id":0,"deskripsi":"Akun dan hak akses","ikon":"person","slot":5,"nama":"Profil","singkat":"Profil","url":"profil"}
  ]
};
