// 📌 Function di TypeScript (Belajar Lebih Dalam)
// 🔹 1. Function Dasar

// Bentuk paling sederhana:

function sapa(nama: string): void {
  console.log("Halo, " + nama);
}

sapa("Ivan");


// 📌 Penjelasan:
// nama: string → parameter wajib berupa string
// : void → artinya function ini tidak mengembalikan nilai, hanya menjalankan aksi


// 🔹 2. Function dengan Return Value

// Function bisa mengembalikan nilai (misalnya number):

function tambah(a: number, b: number): number {
  return a + b;
}

let hasil = tambah(5, 3);
console.log("Hasil:", hasil); // 8


// 🔹 3. Parameter Optional
// Kadang parameter boleh ada, boleh tidak → pakai tanda ?

function sapa2(nama: string, umur?: number): void {
  if (umur) {
    console.log(`Halo ${nama}, umur kamu ${umur} tahun`);
  } else {
    console.log(`Halo ${nama}`);
  }
}

sapa2("Ivan");
sapa2("Budi", 25);


// 🔹 4. Default Parameter
// Kalau parameter nggak diisi, pakai nilai default.

function sapa3(nama: string, salam: string = "Selamat pagi"): void {
  console.log(`${salam}, ${nama}`);
}

sapa3("Ivan");               // Selamat pagi, Ivan
sapa3("Ivan", "Halo bro");   // Halo bro, Ivan


// 🔹 5. Arrow Function (Gaya Singkat)
// Sama seperti function biasa, tapi lebih ringkas.

const kali = (a: number, b: number): number => {
  return a * b;
};

console.log(kali(4, 5)); // 20


// Kalau isi function cuma 1 baris, bisa ditulis super singkat:
const kali2 = (a: number, b: number): number => a * b;


// 🔹 6. Function dengan Union Type
// Parameter bisa lebih dari satu tipe.

function printID(id: number | string): void {
  console.log("ID:", id);
}

printID(123);     // ID: 123
printID("ABC");   // ID: ABC


// 🔹 7. Function dalam Object
// Function bisa disimpan di dalam object (mirip method di class).

let kalkulator = {
  tambah: (a: number, b: number): number => a + b,
  kurang: (a: number, b: number): number => a - b
};

console.log(kalkulator.tambah(10, 5)); // 15
console.log(kalkulator.kurang(10, 5)); // 5


// ✨ Jadi ringkasnya, function di TypeScript bisa:
// Punya parameter wajib, optional, default
// Mengembalikan nilai (return) atau tidak (void)
// Ditulis dengan gaya function biasa atau arrow function
// Bisa digabung dengan konsep tipe data lain (union, object, dll)


// 🎯 Challenge Function: Bangun Datar
// 📌 Aturan Challenge
// Buat file baru bangunDatar.ts
// Buat beberapa function:

// luasPersegi(sisi: number): number
// kelilingPersegi(sisi: number): number
// luasLingkaran(jari: number): number
// kelilingLingkaran(jari: number): number
// luasSegitiga(alas: number, tinggi: number): number

// Jalankan function-function tersebut dengan contoh nilai.
// Tampilkan hasilnya di console.

// 📌 Contoh Kode (kerangka awal)

function luasPersegi(sisi: number): number {
  return sisi * sisi;
}

function kelilingPersegi(sisi: number): number {
  return 4 * sisi;
}

function luasLingkaran(jari: number): number {
  return Math.PI * jari * jari; // PI sudah tersedia di JavaScript
}

function kelilingLingkaran(jari: number): number {
  return 2 * Math.PI * jari;
}

function luasSegitiga(alas: number, tinggi: number): number {
  return 0.5 * alas * tinggi;
}

// Coba jalankan
console.log("Luas Persegi (sisi=4):", luasPersegi(4));
console.log("Keliling Persegi (sisi=4):", kelilingPersegi(4));
console.log("Luas Lingkaran (jari=7):", luasLingkaran(7));
console.log("Keliling Lingkaran (jari=7):", kelilingLingkaran(7));
console.log("Luas Segitiga (alas=10, tinggi=5):", luasSegitiga(10, 5));

// 📌 Output yang Diharapkan
// Luas Persegi (sisi=4): 16
// Keliling Persegi (sisi=4): 16
// Luas Lingkaran (jari=7): 153.93804002589985
// Keliling Lingkaran (jari=7): 43.982297150257104
// Luas Segitiga (alas=10, tinggi=5): 25


// 👉 Kalau kamu berhasil bikin ini, berarti kamu sudah paham function dengan parameter & return value.