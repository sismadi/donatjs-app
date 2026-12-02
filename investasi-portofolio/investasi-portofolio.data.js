// investasi-portofolio.data.js - skema dan data contoh Investasi (Pencatatan Portofolio) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  instrumen: _T("kode|nama|jenis:option:Saham,Reksadana,Obligasi|status:option:Aktif,Nonaktif", [
    ["INS1","Saham BBCA","Saham","Aktif"],
    ["INS2","Reksadana Pasar Uang","Reksadana","Nonaktif"]]),
  transaksi: _T("nomor|tgl:date|nama|instrumen_id:ref:instrumen|jenis:option:Beli,Jual|jumlah:number|harga:rp|status:option:Dicatat,Final", [
    ["TRA-001/2026","2026-11-28","Transaksi 1",1,"Beli",1,25000,"Dicatat"],
    ["TRA-002/2026","2026-12-01","Transaksi 2",2,"Jual",2,40000,"Final"]])
};
