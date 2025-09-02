var Produk = /** @class */ (function () {
    function Produk(nama, harga, stok) {
        this.nama = nama;
        this.harga = harga;
        this.stok = stok;
    }
    Produk.prototype.info = function () {
        console.log("Produk: ".concat(this.nama, ", Harga: ").concat(this.harga, ", Stok: ").concat(this.stok));
    };
    Produk.prototype.beli = function (jumlah) {
        if (jumlah <= this.stok) {
            this.stok -= jumlah;
            console.log("Anda berhasil membeli ".concat(jumlah, " ").concat(this.nama, ". Total pembayaran $").concat(jumlah * this.harga));
        }
        else {
            console.log("Stok tidak mencukupi untuk pembelian ".concat(jumlah, " ").concat(this.nama));
        }
    };
    Produk.prototype.reStok = function (jumlah) {
        return this.stok += jumlah;
    };
    Produk.prototype.tampilStok = function () {
        console.log("Jumlah akhir stok ".concat(this.stok, " dengan nilai sebesar $").concat(this.stok * this.harga));
    };
    return Produk;
}());
var produk = new Produk("Permen", 100, 5);
produk.info();
produk.beli(4);
produk.reStok(2);
produk.tampilStok();
