// jenis jenis operator dalam melakukan operasi
// operator & operand (operan)

// operator adalah simbol atau teks pada operasi
// operan adalah nilai target operasi

let angka1 = 10;
let angka2 = 5;

// UNARY
console.log(`-------- UNARY --------`);
console.log(typeof angka1); // output : number

// BINARY
console.log(`-------- BINARY --------`);
console.log(angka1 + angka2); // output : 15
console.log(angka1 - angka2); // output : 5
console.log(angka1 * angka2); // output : 50
console.log(angka1 / angka2); // output : 2
console.log(angka1 % angka2); // output : 0
// operator dalam contoh tersebut adalah =, -, *, /, %

// TERNARY
console.log(`-------- TERNARY --------`);
let age = 19;
if(age < 18) {
    console.log('Anda masih dibawah umur');
} else {
    console.log('Anda sudah dewasa');
}

// COMPARISON
console.log(`-------- COMPARISON --------`);
angka1 = 19;
angka2 = 10;

console.log(angka1 === angka2); // output : false
console.log(angka1 !== angka2); // output : true
console.log(angka1 > angka2); // output : true
console.log(angka1 >= angka2); // output : true
console.log(angka1 < angka2); // output : false
console.log(angka1 <= angka2); // output : true

// LOGICAL
console.log(`-------- LOGICAL --------`);

// AND
console.log(true && true); // true
console.log(false && true); // false
console.log(true && false); // false
console.log(false && false); // false
console.log((5 === 5) && (3 < 5)); // true

// OR
console.log(true || true); // true
console.log(false || true); // true
console.log(true || false); // true
console.log(false || false); // false
console.log((5 === 5) || (3 > 5)); // true

// NOT
console.log(!true); // false
console.log(!false); // true