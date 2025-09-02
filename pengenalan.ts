// Langkah 1: Apa itu TypeScript?
// JavaScript adalah bahasa pemrograman yang biasanya dipakai untuk website (contohnya tombol, animasi, form login).
// TypeScript (TS) adalah "versi lebih pintar" dari JavaScript. Bedanya:
// JavaScript → fleksibel, tapi bisa bikin error yang susah dilacak.
// TypeScript → lebih ketat, memaksa kita mendefinisikan tipe data (string, number, dll). Jadi lebih aman.

let nama: string = "Ivan";  // Harus string
let umur: number = 20;      // Harus angka

nama = "Budi";  // ✅ Boleh
umur = "dua puluh";  // ❌ Error, karena harus number

// Dengan TypeScript, error bisa ketahuan sebelum program jalan.
// ==================================================================== //

let nama: string = "Ivan";
console.log("Halo, " + nama);

// 📌 Penjelasan:
// let nama: string = "Ivan"; → variabel nama harus berisi teks (string).
// console.log(...) → menampilkan tulisan ke layar.
// ==================================================================== //


// 📌 Variabel & Tipe Data di TypeScript
// 🔹 1. Variabel dengan let dan const
// let → bisa diubah nilainya.
// const → nilainya tetap (nggak bisa diubah).

let umur: number = 20;
umur = 21; // ✅ boleh diubah

const pi: number = 3.14;
// pi = 3.1415; ❌ error, karena const tidak bisa diubah


// 🔹 2. Tipe Data Dasar
// TypeScript memaksa kita menentukan tipe data.

// Tipe	Contoh
// string	"Halo Dunia"
// number	42, 3.14
// boolean	true, false
// any	bisa berisi apa saja (disarankan dihindari)
// null / undefined	nilai kosong

let nama: string = "Ivan";
let umur: number = 20;
let sudahMenikah: boolean = false;

console.log(nama, umur, sudahMenikah);


// 🔹 3. Array
// Kalau mau simpan banyak data sekaligus:

let angka: number[] = [1, 2, 3, 4, 5];
let buah: string[] = ["apel", "mangga", "pisang"];

console.log(angka);
console.log(buah);

// 📌 Artinya:
// number[] → array yang isinya angka.
// string[] → array yang isinya teks.


// 🔹 4. Object
// Untuk menyimpan data yang punya banyak properti:

let user: { nama: string; umur: number; aktif: boolean } = {
  nama: "Ivan",
  umur: 20,
  aktif: true,
};

console.log(user.nama);  // Output: Ivan


// 🔹 5. Union Type
// Kalau variabel bisa lebih dari satu tipe:

let id: string | number;

id = 123;       // ✅ boleh
id = "ABC123";  // ✅ boleh
id = true;      // ❌ error, karena bukan string atau number


// 🔹 6. any (boleh isi apa saja, tapi hati-hati!)

let data: any = 5;
data = "Halo";  // ✅ boleh
data = true;    // ✅ boleh

// 📌 Biasanya any dipakai kalau kita belum tahu tipe datanya. Tapi kalau bisa, hindari biar aman.

// ✅ Jadi sampai sini, kamu sudah kenal:
// Variabel (let, const)
// Tipe dasar (string, number, boolean)
// Array
// Object
// Union type

// ==================================================================== //


// 🎯 Latihan Kecil: Biodata dengan TypeScript
// 📌 Tugasmu:

// Buat file baru: biodata.ts
// Tulis kode untuk menyimpan biodata kamu sendiri dengan aturan berikut:
// Nama → string
// Umur → number
// Status menikah → boolean
// Hobi → string[] (array berisi daftar hobi kamu)
// Alamat → object dengan properti:
// jalan → string
// kota → string
// kodePos → number
// Tampilkan semua data ke console dengan console.log().

// 📌 Contoh (bukan jawaban final, kamu isi sesuai datamu sendiri):

let biodata = {
  nama: "Ivan",
  umur: 20,
  menikah: false,
  hobi: ["Coding", "Membaca", "Gaming"],
  alamat: {
    jalan: "Jl. Merdeka No. 1",
    kota: "Jakarta",
    kodePos: 12345
  }
};

console.log("Nama:", biodata.nama);
console.log("Umur:", biodata.umur);
console.log("Menikah:", biodata.menikah);
console.log("Hobi:", biodata.hobi);
console.log("Alamat:", biodata.alamat.jalan, biodata.alamat.kota, biodata.alamat.kodePos);

// 📌 Setelah kamu tulis biodata.ts:
// Compile → npx tsc biodata.ts
// Jalankan → node biodata.js
// Lihat hasilnya di console.

// ==================================================================== //

// 🎯 Challenge Tambahan: Hitung Umur 5 Tahun ke Depan

// Lanjutkan file biodata.ts kamu.
// Buat sebuah function bernama hitungUmur5Tahun yang:
// menerima parameter umurSekarang (tipe number)
// mengembalikan umur kamu 5 tahun ke depan

// 📌 Contoh Kode:

function hitungUmur5Tahun(umurSekarang: number): number {
  return umurSekarang + 5;
}

let umurSekarang = 20;
let umurNanti = hitungUmur5Tahun(umurSekarang);

console.log("Umur saya sekarang:", umurSekarang);
console.log("Umur saya 5 tahun lagi:", umurNanti);

// ==================================================================== //

// 📌 Challenge Lengkap
// Gabungkan dengan biodata kamu sebelumnya:

let biodata = {
  nama: "Ivan",
  umur: 20,
  menikah: false,
  hobi: ["Coding", "Membaca", "Gaming"],
  alamat: {
    jalan: "Jl. Merdeka No. 1",
    kota: "Jakarta",
    kodePos: 12345,
  },
};

// Function
function hitungUmur5Tahun(umurSekarang: number): number {
  return umurSekarang + 5;
}

console.log("Nama:", biodata.nama);
console.log("Umur sekarang:", biodata.umur);
console.log("Umur 5 tahun lagi:", hitungUmur5Tahun(biodata.umur));

// ==================================================================== //

// 🎯 Challenge Baru: Kalkulator Sederhana
// 📌 Aturan Challenge

// Buat file baru: kalkulator.ts
// Buat empat function:
// tambah(a: number, b: number): number
// kurang(a: number, b: number): number
// kali(a: number, b: number): number
// bagi(a: number, b: number): number
// Jalankan semua function dan tampilkan hasilnya ke console.

// 📌 Contoh Kode (kerangka awal, nanti kamu isi sesuai aturan)

function tambah(a: number, b: number): number {
  return a + b;
}

function kurang(a: number, b: number): number {
  return a - b;
}

function kali(a: number, b: number): number {
  return a * b;
}

function bagi(a: number, b: number): number {
  if (b === 0) {
    console.log("Error: tidak bisa membagi dengan 0");
    return 0;
  }
  return a / b;
}

// Coba jalankan
console.log("Tambah:", tambah(10, 5));
console.log("Kurang:", kurang(10, 5));
console.log("Kali:", kali(10, 5));
console.log("Bagi:", bagi(10, 5));

// 📌 Output yang Diharapkan
// Tambah: 15
// Kurang: 5
// Kali: 50
// Bagi: 2