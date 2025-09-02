var daftarProduk = [
    { nama: "Laptop", harga: 7500000, stok: 1, deskripsi: "Laptop untuk kerja dan gaming" },
    { nama: "Mouse", harga: 150000, stok: 1 },
    { nama: "Keyboard", harga: 300000, stok: 1, deskripsi: "Mechanical keyboard" }
];
function tampilkanProduk(produk) {
    console.log("Nama:", produk.nama);
    console.log("Harga:", produk.harga);
    console.log("Stok:", produk.stok);
    if (produk.deskripsi) {
        console.log("Deskripsi:", produk.deskripsi);
    }
    console.log("-------------------");
}
function hitungTotalNilaiStok(daftar) {
    var total = 0;
    for (var _i = 0, daftar_1 = daftar; _i < daftar_1.length; _i++) {
        var p = daftar_1[_i];
        total += p.harga * p.stok;
    }
    return total;
}
// Jalankan function untuk semua produk
for (var _i = 0, daftarProduk_1 = daftarProduk; _i < daftarProduk_1.length; _i++) {
    var p = daftarProduk_1[_i];
    tampilkanProduk(p);
}
console.log("Total Nilai Stok:", hitungTotalNilaiStok(daftarProduk));
