// fleet-management.data.js - skema dan data contoh Fleet Management (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jenis: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JEN1","Mobil","Aktif"],
    ["JEN2","Motor","Nonaktif"]]),
  kendaraan: _T("kode|nama|jenis_id:ref:jenis|lokasi|status:option:Baik,Servis", [
    ["KEN1","Kendaraan 1",1,"Lokasi 1","Baik"],
    ["KEN2","Kendaraan 2",2,"Lokasi 2","Servis"]]),
  perjalanan: _T("nomor|tgl:date|nama|kendaraan_id:ref:kendaraan|jenis:option:Antar,Servis,BBM|biaya:rp|status:option:Direncanakan,Berjalan,Selesai", [
    ["PER-001/2026","2026-11-28","Perjalanan 1",1,"Antar",50000,"Direncanakan"],
    ["PER-002/2026","2026-12-01","Perjalanan 2",2,"Servis",75000,"Berjalan"]])
};
