// 📌 Challenge OOP Level 1: Object dengan Function (Method)
// 📌 Aturan

// Buat file baru bangunDatarObject.ts.
// Buat sebuah object bernama BangunDatar.
// Di dalamnya ada function (method) untuk menghitung:

// luasPersegi(sisi: number)
// kelilingPersegi(sisi: number)
// luasLingkaran(jari: number)
// kelilingLingkaran(jari: number)
// luasSegitiga(alas: number, tinggi: number)

// 📌 Contoh Kode

let BangunDatar = {
  luasPersegi: (sisi: number): number => sisi * sisi,
  kelilingPersegi: (sisi: number): number => 4 * sisi,
  luasLingkaran: (jari: number): number => Math.PI * jari * jari,
  kelilingLingkaran: (jari: number): number => 2 * Math.PI * jari,
  luasSegitiga: (alas: number, tinggi: number): number => 0.5 * alas * tinggi,
};

// Coba jalankan
console.log("Luas Persegi:", BangunDatar.luasPersegi(4));
console.log("Keliling Persegi:", BangunDatar.kelilingPersegi(4));
console.log("Luas Lingkaran:", BangunDatar.luasLingkaran(7));
console.log("Keliling Lingkaran:", BangunDatar.kelilingLingkaran(7));
console.log("Luas Segitiga:", BangunDatar.luasSegitiga(10, 5));

// 📌 Challenge Upgrade: Class
// Kalau pakai class, kita bisa bikin blueprint (cetakan) untuk object.

// Contoh:

class Persegi {
  sisi: number;

  constructor(sisi: number) {
    this.sisi = sisi;
  }

  luas(): number {
    return this.sisi * this.sisi;
  }

  keliling(): number {
    return 4 * this.sisi;
  }
}

// Coba jalankan
let persegi1 = new Persegi(5);
console.log("Luas Persegi:", persegi1.luas());
console.log("Keliling Persegi:", persegi1.keliling());


// 📌 Di sini:
// class Persegi → blueprint untuk bangun persegi.
// constructor → dipanggil saat membuat object baru (new Persegi(5)).
// this.sisi → merujuk ke data dalam object.

// ==================================================================== //


// 🎯 Latihan Object Sederhana
// 📌 Aturan Latihan

// Buat file person.ts.
// Buat sebuah object bernama person yang punya:
// nama (string)
// umur (number)
// menikah (boolean)
// sapa() → function (method) untuk menampilkan sapaan.

// 📌 Contoh Kode

let person = {
  nama: "Ivan",
  umur: 20,
  menikah: false,
  sapa: function (): void {
    console.log(`Halo, nama saya ${this.nama}, umur saya ${this.umur} tahun.`);
  }
};

// Coba jalankan
console.log("Nama:", person.nama);
console.log("Umur:", person.umur);
console.log("Status menikah:", person.menikah);
person.sapa();

// 📌 Output yang Diharapkan
// Nama: Ivan
// Umur: 20
// Status menikah: false
// Halo, nama saya Ivan, umur saya 20 tahun.

// 📌 Penjelasan:
// person adalah object.
// sapa() adalah method (function di dalam object).
// this.nama dan this.umur dipakai untuk ambil data dari dalam object itu sendiri.

// ==================================================================== //


// latihan person biar benar-benar paham cara kerja object + method.

// 📌 Ringkasan yang kamu sudah pelajari sampai latihan person:
// Variabel & Tipe Data → string, number, boolean, array, object.
// Function → parameter, return, optional, default, arrow function.
// Object → menyimpan data + function di dalamnya (method).
// this dipakai untuk mengakses data dalam object.

// Contoh kecil yang kamu sudah kuasai:

let person = {
  nama: "Ivan",
  umur: 20,
  menikah: false,
  sapa: function (): void {
    console.log(`Halo, nama saya ${this.nama}, umur saya ${this.umur} tahun.`);
  }
};

person.sapa();
