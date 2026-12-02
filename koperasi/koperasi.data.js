// koperasi.data.js - skema dan data contoh Koperasi dan Simpan Pinjam (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  produk: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Produk 1","Aktif"],
    ["PRO2","Produk 2","Nonaktif"]]),
  anggota: _T("kode|nama|produk_id:ref:produk|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["ANG1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["ANG2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  transaksi: _T("nomor|tgl:date|nama|anggota_id:ref:anggota|jenis:option:Simpanan,Pinjaman,Angsuran|nominal:rp|status:option:Dicatat,Disetujui", [
    ["TRA-001/2026","2026-11-28","Transaksi 1",1,"Simpanan",50000,"Dicatat"],
    ["TRA-002/2026","2026-12-01","Transaksi 2",2,"Pinjaman",75000,"Disetujui"]])
};
