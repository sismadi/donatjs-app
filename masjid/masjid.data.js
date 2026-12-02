// masjid.data.js - skema dan data contoh Manajemen Masjid dan Rumah Ibadah (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  bidang: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["BID1","Bidang 1","Aktif"],
    ["BID2","Bidang 2","Nonaktif"]]),
  jamaah: _T("kode|nama|bidang_id:ref:bidang|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["JAM1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["JAM2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  infaq: _T("nomor|tgl:date|nama|jamaah_id:ref:jamaah|jenis:option:Infaq,Zakat,Wakaf|nominal:rp|status:option:Dicatat,Disalurkan", [
    ["INF-001/2026","2026-11-28","Infaq 1",1,"Infaq",50000,"Dicatat"],
    ["INF-002/2026","2026-12-01","Infaq 2",2,"Zakat",75000,"Disalurkan"]])
};
