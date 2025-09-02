// 📌 Function Lanjutan di TypeScript
// 🔹 1. Function dengan Rest Parameter (...args)

// Kadang kita nggak tahu berapa jumlah parameter yang akan diterima.
// Solusi: rest parameter.

function jumlahkan(...angka: number[]): number {
  let total = 0;
  for (let n of angka) {
    total += n;
  }
  return total;
}

console.log(jumlahkan(1, 2, 3));        // 6
console.log(jumlahkan(10, 20, 30, 40)); // 100


// 🔹 2. Function Overloading

// TypeScript bisa punya beberapa definisi function dengan nama sama tapi tipe parameter berbeda.

function gabung(a: string, b: string): string;
function gabung(a: number, b: number): number;

function gabung(a: any, b: any): any {
  return a + b;
}

console.log(gabung(5, 10));     // 15
console.log(gabung("Hello ", "TS")); // Hello TS

// 📌 Jadi kita bisa punya function fleksibel, tapi tetap aman dengan tipe data.


// 🔹 3. Anonymous Function

// Function tanpa nama, biasanya dipakai langsung.

let sapa = function(nama: string): void {
  console.log("Halo " + nama);
};

sapa("Ivan");


// 🔹 4. Higher-Order Function

// Function bisa menerima function lain sebagai parameter.
// Contoh: array method map, filter, forEach.

let angka = [1, 2, 3, 4, 5];

let hasil = angka.map((n) => n * 2); 
console.log(hasil); // [2, 4, 6, 8, 10]


// 🔹 5. Generic Function

// Generic artinya function bisa dipakai untuk berbagai tipe data, bukan hanya satu.

function identitas<T>(value: T): T {
  return value;
}

console.log(identitas<string>("Halo")); // Halo
console.log(identitas<number>(123));    // 123

// 📌 T adalah placeholder tipe → bisa diganti jadi apa saja (string, number, boolean, object).
// Ini sangat berguna kalau bikin function reusable.


// 🔹 6. Function dengan Default Generic

// Kita bisa kasih default type di generic:

function wrap<T = string>(value: T): T[] {
  return [value];
}

console.log(wrap("Halo")); // ["Halo"]
console.log(wrap(123));    // [123]

// ✨ Jadi function di TypeScript bisa:
// Terima banyak parameter sekaligus (rest parameter)
// Fleksibel dengan banyak definisi (overloading)
// Dipakai tanpa nama (anonymous)
// Bisa menerima function lain (higher-order)
// Dipakai untuk berbagai tipe (generics)


// 🎯 Latihan Kecil: Membalik Array dengan Generics
// 📌 Aturan

// Buat file baru generic.ts.
// Buat function balikArray<T>(arr: T[]): T[]
// Function menerima array dengan tipe apa saja (generic).
// Function mengembalikan array baru yang sudah dibalik urutannya.
// Uji function dengan beberapa tipe array:
// Array angka → [1, 2, 3, 4]
// Array string → ["a", "b", "c"]
// Array boolean → [true, false, true]

// 📌 Contoh Kode

function balikArray<T>(arr: T[]): T[] {
  return arr.reverse();
}

// Uji dengan berbagai tipe
console.log(balikArray<number>([1, 2, 3, 4]));  // [4, 3, 2, 1]
console.log(balikArray<string>(["a", "b", "c"]));  // ["c", "b", "a"]
console.log(balikArray<boolean>([true, false, true]));  // [true, false, true] (dibalik tetap sama karena simetris 😀)

// 📌 Output yang Diharapkan
// [ 4, 3, 2, 1 ]
// [ 'c', 'b', 'a' ]
// [ true, false, true ]

// ✨ Dengan latihan ini, kamu sudah bisa bikin function yang reusable untuk berbagai tipe data.