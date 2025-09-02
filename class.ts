// 📌 1. Apa itu Class?

// Class adalah blueprint (cetakan) untuk membuat object.
// Kalau interface cuma kontrak struktur data, class bisa punya:
// - property (data yang dimiliki)
// - method (fungsi yang bisa dipanggil)
// - constructor (fungsi khusus yang dipanggil saat object dibuat)


// 📌 2. Contoh Class Dasar

class Person {
  nama: string;
  umur: number;

  // constructor: dipanggil saat object dibuat
  constructor(nama: string, umur: number) {
    this.nama = nama;
    this.umur = umur;
  }

  // method
  sapa(): void {
    console.log(`Halo, nama saya ${this.nama}, umur saya ${this.umur} tahun.`);
  }
}

// Membuat object dari class Person
let orang1 = new Person("Ivan", 25);
orang1.sapa(); // Halo, nama saya Ivan, umur saya 25 tahun.

let orang2 = new Person("Budi", 30);
orang2.sapa(); // Halo, nama saya Budi, umur saya 30 tahun.


// 📌 3. Penjelasan

// - class Person → mendefinisikan blueprint.
// - nama dan umur → property dari class.
// - constructor(nama, umur) → dipanggil otomatis saat new Person(...).
// - this.nama → mengacu pada property di dalam object.
// - sapa() → method untuk menyapa.

// 📌 4. Output
// Halo, nama saya Ivan, umur saya 25 tahun.
// Halo, nama saya Budi, umur saya 30 tahun.


// 📌 Kerangka Class Produk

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
produk.reStok(2);
produk.tampilStok();

// 📌 Output
// Produk: Permen, Harga: 100, Stok: 5
// Anda berhasil membeli 4 Permen. Total pembayaran $400
// Jumlah akhir stok 3 dengan nilai sebesar $300

// ✨ Dari sini, kamu sudah bisa bikin blueprint produk apa saja.


// ✨ Dengan ini kamu sudah kuasai:
// - Property & Constructor
// - Method untuk manipulasi data
// - Mengembalikan nilai dari function