class Produk {
    nama: string;
    harga: number;
    stok: number;

    constructor(nama: string, harga: number, stok: number) {
        this.nama = nama;
        this.harga = harga;
        this.stok = stok;
    }

    info(): void {
        console.log(`Produk: ${this.nama}, Harga: ${this.harga}, Stok: ${this.stok}`);
    }

    beli(jumlah: number): void {
        if(jumlah <= this.stok) {
            this.stok -= jumlah;
            console.log(`Anda berhasil membeli ${jumlah} ${this.nama}. Total pembayaran $${jumlah * this.harga}`)
        } else {
            console.log(`Stok tidak mencukupi untuk pembelian ${jumlah} ${this.nama}`);
        }
    }

    reStok(jumlah: number): number {
        return this.stok += jumlah;
    }

    tampilStok(): void {
        console.log(`Jumlah akhir stok ${this.stok} dengan nilai sebesar $${this.stok * this.harga}`);
    }
}

let produk = new Produk("Permen", 100, 5);

produk.info();
produk.beli(4);
produk.reStok(2)
produk.tampilStok();