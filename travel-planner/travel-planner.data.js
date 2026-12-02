// travel-planner.data.js - skema dan data contoh Travel Planner (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  destinasi: _T("kode|nama|kota|status:option:Aktif,Nonaktif", [
    ["DES1","Yogyakarta","Kota 1","Aktif"],
    ["DES2","Bali","Kota 2","Nonaktif"]]),
  perjalanan: _T("nomor|tgl:date|nama|destinasi_id:ref:destinasi|anggaran:rp|status:option:Rencana,Berangkat,Selesai", [
    ["PER-001/2026","2026-11-28","Perjalanan 1",1,50000,"Rencana"],
    ["PER-002/2026","2026-12-01","Perjalanan 2",2,75000,"Berangkat"]]),
  pengeluaran: _T("perjalanan_id:ref:perjalanan|nama|jumlah:number|harga:rp", [
    [1,"Tiket kereta",1,25000],
    [2,"Penginapan",2,40000]], "Pengeluaran")
};
