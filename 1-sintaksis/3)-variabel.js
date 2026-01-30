// variabel adalah wadah untuk menampung sebuah nilai
// ada 2 cara yaitu:
// const dan let

// const (konstan)
// const tidak bisa diinisialisasi ulang nilainya (tidak bisa diubah)
// jika dipaksa ubah, tidak akan pernah dieksekusi
const id = 123;

console.log(id); // output : 123


// let
// let bisa diinisiasi ulang nilainya
let username = 'Rifqi';

console.log(`Sebelum diubah: ${username}`); // output : Sebelum diubah : Rifqi

username = 'anotherifqi'

console.log(`Setelah diubah: ${username}`); // output : Setelah diubah : anotherifqi


// tidak boleh memberikan nama variabel yang sama
// kecuali dalam cangkupan lain (function)
function company() {
    const name = 'i2'; // nama variabel sama

    console.log(`Nama Perusahaan: ${name}`);
}

function employee() {
    const name = 'Rifqi'; // nama variabel sama
    const division = 'Backend';

    console.log(`Nama pekerja: ${name}`);
    console.log(`Divisi: ${division}`);
}

company();
employee();


// nama variabel tidak boleh mengandung karakter selain huruf, angka, dan underscore
/*
const first-name = 'Rifqi';
const last name = 'Khoerulli';
const @message = 'hello, world!';
*/

// nama variabel juga tidak boleh diawali angka
/*
const 1stName = 'Rifqi';
const 2ndName = 'Khoerulli';
*/