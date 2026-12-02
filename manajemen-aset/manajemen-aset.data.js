// manajemen-aset.data.js - skema dan data contoh Manajemen Aset (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kategori: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KAT1","Elektronik","Aktif"],
    ["KAT2","Furnitur","Nonaktif"]]),
  aset: _T("kode|nama|kategori_id:ref:kategori|lokasi|status:option:Baik,Rusak", [
    ["ASE1","Laptop Kantor",1,"Lokasi 1","Baik"],
    ["ASE2","Meja Rapat",2,"Lokasi 2","Rusak"]]),
  pemeliharaan: _T("nomor|tgl:date|nama|aset_id:ref:aset|jenis:option:Rutin,Perbaikan,Kalibrasi|biaya:rp|status:option:Direncanakan,Berjalan,Selesai", [
    ["PEM-001/2026","2026-11-28","Pemeliharaan 1",1,"Rutin",50000,"Direncanakan"],
    ["PEM-002/2026","2026-12-01","Pemeliharaan 2",2,"Perbaikan",75000,"Berjalan"]])
};
