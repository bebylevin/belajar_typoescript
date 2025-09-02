// 📌 Interface di TypeScript

// 🔹 1. Apa itu Interface?
// Interface adalah blueprint/aturan untuk object.
// Contoh tanpa interface:

let person = {
  nama: "Ivan",
  umur: 20,
  menikah: false
};

// 📌 Masalah: kalau salah nulis property (umurr), TypeScript tidak selalu protes.


// 🔹 2. Interface Dasar
// Dengan interface, kita bisa bikin aturan dulu:

interface Person {
  nama: string;
  umur: number;
  menikah: boolean;
}

let orang1: Person = {
  nama: "Ivan",
  umur: 20,
  menikah: false
};

console.log(orang1);

// 📌 Kalau ada property yang salah atau kurang → langsung error saat compile.


// 🔹 3. Interface dengan Function (Method)
// Kita bisa definisikan method juga:

interface Person {
  nama: string;
  umur: number;
  menikah: boolean;
  sapa(): void;
}

let orang2: Person = {
  nama: "Budi",
  umur: 25,
  menikah: true,
  sapa: function (): void {
    console.log(`Halo, saya ${this.nama}, umur saya ${this.umur}`);
  }
};

orang2.sapa();


// 🔹 4. Optional Property
// Kadang ada property yang opsional (nggak wajib diisi). Caranya pakai ?:

interface Person {
  nama: string;
  umur: number;
  menikah?: boolean; // boleh ada, boleh tidak
}

let orang3: Person = {
  nama: "Siti",
  umur: 22
};

console.log(orang3);


// 🔹 5. Interface untuk Array
// Misalnya kita punya array berisi banyak Person:

let daftarOrang: Person[] = [
  { nama: "Ivan", umur: 20, menikah: false },
  { nama: "Budi", umur: 25, menikah: true },
  { nama: "Siti", umur: 22 }
];

console.log(daftarOrang);

// ✨ Jadi, interface itu bikin kode kita lebih aman, rapi, dan gampang dipelihara.

// ==================================================================== //


// Perfect 👍 latihan kecil dulu biar konsep interface benar-benar nempel.

// 🎯 Latihan Kecil: Interface Produk
// 📌 Aturan

// Buat file baru produk.ts.
// Buat sebuah interface bernama Produk dengan property:
// nama: string
// harga: number
// stok: number
// deskripsi?: string (opsional)
// Buat beberapa object Produk dan simpan di array daftarProduk.
// Buat function tampilkanProduk(produk: Produk) untuk menampilkan detail produk ke console.

// 📌 Contoh Kode (kerangka awal)

interface Produk {
  nama: string;
  harga: number;
  stok: number;
  deskripsi?: string; // opsional
}

let daftarProduk: Produk[] = [
  { nama: "Laptop", harga: 7500000, stok: 10, deskripsi: "Laptop untuk kerja dan gaming" },
  { nama: "Mouse", harga: 150000, stok: 50 },
  { nama: "Keyboard", harga: 300000, stok: 25, deskripsi: "Mechanical keyboard" }
];

function tampilkanProduk(produk: Produk): void {
  console.log("Nama:", produk.nama);
  console.log("Harga:", produk.harga);
  console.log("Stok:", produk.stok);
  if (produk.deskripsi) {
    console.log("Deskripsi:", produk.deskripsi);
  }
  console.log("-------------------");
}

// Jalankan function untuk semua produk
for (let p of daftarProduk) {
  tampilkanProduk(p);
}

// 📌 Output yang Diharapkan
// Nama: Laptop
// Harga: 7500000
// Stok: 10
// Deskripsi: Laptop untuk kerja dan gaming
// -------------------
// Nama: Mouse
// Harga: 150000
// Stok: 50
// -------------------
// Nama: Keyboard
// Harga: 300000
// Stok: 25
// Deskripsi: Mechanical keyboard
// -------------------


// 👉 Kalau kamu berhasil bikin ini, berarti kamu sudah paham interface + array of object + function 🎉.

// ==================================================================== //


// Nicee 🔥 sekarang kita upgrade challenge biar lebih seru.
// Kita masih pakai interface Produk, tapi kali ini ditambah function untuk menghitung total nilai stok.

// // 🎯 Challenge Upgrade: Total Nilai Stok Produk
// // 📌 Aturan

// // Lanjutkan file produk.ts kamu.
// // Tambahkan sebuah function bernama:
// // hitungTotalNilaiStok(daftar: Produk[]): number
// // Fungsinya: menghitung total nilai semua produk, rumusnya:
// // total += harga * stok
// Tampilkan hasil total nilai stok ke console.

// 📌 Contoh Kode

interface Produk {
  nama: string;
  harga: number;
  stok: number;
  deskripsi?: string;
}

let daftarProduk: Produk[] = [
  { nama: "Laptop", harga: 7500000, stok: 10, deskripsi: "Laptop untuk kerja dan gaming" },
  { nama: "Mouse", harga: 150000, stok: 50 },
  { nama: "Keyboard", harga: 300000, stok: 25, deskripsi: "Mechanical keyboard" }
];

function tampilkanProduk(produk: Produk): void {
  console.log("Nama:", produk.nama);
  console.log("Harga:", produk.harga);
  console.log("Stok:", produk.stok);
  if (produk.deskripsi) {
    console.log("Deskripsi:", produk.deskripsi);
  }
  console.log("-------------------");
}

function hitungTotalNilaiStok(daftar: Produk[]): number {
  let total = 0;
  for (let p of daftar) {
    total += p.harga * p.stok;
  }
  return total;
}

// Jalankan function untuk semua produk
for (let p of daftarProduk) {
  tampilkanProduk(p);
}

console.log("Total Nilai Stok:", hitungTotalNilaiStok(daftarProduk));

// 📌 Output yang Diharapkan
// Nama: Laptop
// Harga: 7500000
// Stok: 10
// Deskripsi: Laptop untuk kerja dan gaming
// -------------------
// Nama: Mouse
// Harga: 150000
// Stok: 50
// -------------------
// Nama: Keyboard
// Harga: 300000
// Stok: 25
// Deskripsi: Mechanical keyboard
// -------------------
// Total Nilai Stok: 81500000
