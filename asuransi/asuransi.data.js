// asuransi.data.js - skema dan data contoh Asuransi Online (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  produk: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Produk 1","Aktif"],
    ["PRO2","Produk 2","Nonaktif"]]),
  nasabah: _T("kode|nama|produk_id:ref:produk|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["NAS1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["NAS2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  klaim: _T("nomor|tgl:date|nama|nasabah_id:ref:nasabah|jenis:option:Kesehatan,Kendaraan|nominal:rp|status:option:Diajukan,Verifikasi,Dibayar", [
    ["KLA-001/2026","2026-11-28","Klaim 1",1,"Kesehatan",50000,"Diajukan"],
    ["KLA-002/2026","2026-12-01","Klaim 2",2,"Kendaraan",75000,"Verifikasi"]]),
  polis: _T("nomor|tgl:date|nama|nasabah_id:ref:nasabah|premi:rp|status:option:Aktif,Berakhir", [
    ["POL-001/2026","2026-11-28","Polis 1",1,50000,"Aktif"],
    ["POL-002/2026","2026-12-01","Polis 2",2,75000,"Berakhir"]])
};
