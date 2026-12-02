// manajemen-gedung.data.js - skema dan data contoh Manajemen Gedung dan Fasilitas (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  ruangan: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["RUA1","Aula Utama",10,25000,"Aktif"],
    ["RUA2","Ruang Rapat 1",20,40000,"Nonaktif"]]),
  penyewa: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEN2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  pemakaian: _T("nomor|tgl:date|nama|penyewa_id:ref:penyewa|ruangan_id:ref:ruangan|jam:number|tarif:rp|status:option:Dipesan,Checkin,Selesai,Batal", [
    ["PEM-001/2026","2026-11-28","Pemakaian 1",1,1,10,25000,"Dipesan"],
    ["PEM-002/2026","2026-12-01","Pemakaian 2",2,2,20,40000,"Checkin"]])
};
