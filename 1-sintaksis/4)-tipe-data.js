// string
// string adalah tipe data yang mempresentasikan teks.

const string1 = "contoh string";
const string2 = 'contoh string';
const string3 = `contoh string`;

// backstick (`) yang paling sering digunakan untuk mencetak string
// karena dapat menyisipkan variabel didalamnya menggunakan ${}
const tahun = 2025;
console.log(`Sekarang adalah tahun ${tahun}`); // output : Sekarang adalah tahun 2025

// \n untuk memindahkan baris (enter)
console.log(`Baris 1.\nBaris 2.`);
/*
output:
Baris 1.
Baris 2.
 */


// number
// number adalah tipe data yang mempresentasikan angka

1
10
3.14

// number juga memiliki nilai Infinity atau NaN

const angka = 10/0;
console.log(angka); // output : Infinity

const huruf = Number(`Rifqi`);
console.log(huruf); // output : NaN


// boolean
// boolean hanya memiliki nilai `true` dan `false`

const benar = true;
const salah = false;
console.log(benar, salah); // output : true false

// boolean juga bisa diperoleh dari hasil operator

const isGreater = 5 > 2;

console.log(isGreater); // output : true


// nilai kosong (null & undefined)
// null diadopsi sebagai tipe data yang nilai yang tidak ada
let kosong = null;

console.log(kosong); // output : null

// undefined muncul ketika mendeklarasikan variabel tanpa inisiasi nilai
let takTerdefinisi;

console.log(takTerdefinisi); // output : undefined

// null dianggap sebagai standar untuk menunjukkan nilai yang tidak ada
// ketika berniat memberi nilai kosong, disarankan gunakan null