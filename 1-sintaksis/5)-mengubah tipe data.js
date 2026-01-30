// mengubah nilai data (konversi eksplisit & implisit)
// konversi eksplisit
// konversi eksplisit adalah konversi yang dilakukan dengan instruksi yang jelas (dari programmer)

console.log(`-------- KONVERSI EKSPLISIT --------`);

// MENGUBAH KE STRING
// bisa menggunakan String() atau .toString()
console.log(`-------- MENGUBAH KE STRING --------`);

let angka = 123;
let isTrue = true;

let strAngka = String(angka);
let strIsTrue = isTrue.toString();

console.log(typeof strAngka); // output : string
console.log(typeof strIsTrue); // output : string
console.log(strAngka); // output : '123'
console.log(strIsTrue); // output : true'

// MENGUBAH KE NUMBER

// bisa menggunakan Number()
// atau yang lebih spesifik parseInt() & parseFloat()
// parseInt untuk mengubah ke bilangan bulat Integer
// parseFloat untuk mengubah ke bilangan desimal (float)
// fungsi parse juga hanya membaca angka dalam variabel
console.log(`-------- MENGUBAH KE NUMBER --------`);

isTrue = true;
let cmInt = '123 cm';
let kmFloat = '3.14 km';

let numFromBoolean = Number(isTrue);
let numFromString = parseInt(cmInt); // hanya membaca angka dalam variabel
let numFromFloat = parseFloat(kmFloat); // hanya membaca angka dalam variabel

console.log(typeof numFromBoolean); // output : number
console.log(typeof numFromString); // output : number
console.log(typeof numFromFloat); // output : number
console.log(numFromBoolean); // output : 1 (jika false maka 0)
console.log(numFromString); // output : 123
console.log(numFromFloat); // output : 3.14

// MENGUBAH KE BOOLEAN
// hanya mengubah nilai yang bernilai true jika ada nilai
// jika tidak ada nilai maka akan bernilai false
// menggunakan Boolean()
console.log(`-------- MENGUBAH KE BOOLEAN --------`);

let number = 123;
let string = 'Rifqi';
let empty = null;

let boolFromNumber = Boolean(number);
let boolFromString = Boolean(string);
let boolFromNull = Boolean(empty);

console.log(boolFromNumber); // output: true
console.log(boolFromString); // output: true
console.log(boolFromNull); // output: false

// konversi implisit
// konversi implisit adalah konversi yang dilakukan secara otomatis oleh javascript
// ketika kita menetapkan nilai ke variabel yang sudah ada
console.log(`-------- KONVERSI IMPLISIT --------`);

// string
console.log(`-------- STRING --------`);
let umur = 19;
let umurKu = `Saya berumur ` + umur + ` tahun`;

console.log(umurKu); // output : Saya berumur 19 tahun
console.log(typeof umurKu); // output : string

// number
console.log(`-------- NUMBER --------`);
let strNumber = '123';
let hasilNumTambah = strNumber + 1;
let hasilNumKali = strNumber * 2;

console.log(hasilNumTambah); // output : 1231
console.log(hasilNumKali); // output : 246
console.log(typeof hasilNumTambah); // output : string
console.log(typeof hasilNumKali); // output : number

// boolean
console.log(`-------- BOOLEAN --------`);
let strBoolean = true;
let hasilBool = strBoolean + 1;

console.log(hasilBool); // output : 2
console.log(typeof hasilBool); // output : number
