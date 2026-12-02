// keuangan-akuntansi.data.js - skema dan data contoh Keuangan dan Akuntansi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  akun: _T("kode|nama|jenis:option:Aset,Kewajiban,Pendapatan,Beban|status:option:Aktif,Nonaktif", [
    ["AKU1","Kas","Aset","Aktif"],
    ["AKU2","Pendapatan Jasa","Pendapatan","Nonaktif"]]),
  jurnal: _T("nomor|tgl:date|nama|status:option:Draft,Posting", [
    ["JUR-001/2026","2026-11-28","Jurnal 1","Draft"],
    ["JUR-002/2026","2026-12-01","Jurnal 2","Posting"]]),
  jurnal_item: _T("jurnal_id:ref:jurnal|akun_id:ref:akun|debit:rp|kredit:rp", [
    [1,1,100000,0],
    [2,2,0,100000]], "Baris jurnal")
};
