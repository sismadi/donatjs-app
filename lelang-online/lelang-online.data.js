// lelang-online.data.js - skema dan data contoh Lelang Online (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  lot: _T("kode|nama|harga_awal:rp|status:option:Dibuka,Ditutup", [
    ["LOT1","Lot 1",50000,"Dibuka"],
    ["LOT2","Lot 2",75000,"Ditutup"]]),
  peserta: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PES1","Peserta 1","0812-0000-0001","Aktif"],
    ["PES2","Peserta 2","0812-0000-0002","Nonaktif"]]),
  penawaran: _T("nomor|tgl:date|nama|lot_id:ref:lot|peserta_id:ref:peserta|nilai:rp|status:option:Masuk,Menang,Kalah", [
    ["PEN-001/2026","2026-11-28","Penawaran 1",1,1,50000,"Masuk"],
    ["PEN-002/2026","2026-12-01","Penawaran 2",2,2,75000,"Menang"]])
};
