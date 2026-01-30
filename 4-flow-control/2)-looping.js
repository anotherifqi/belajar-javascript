// looping adalah statements untuk mengeksekusi kode secara berulang
// for loops, for in, for of, while, do while

// for loops
// struktur for loops
// for (variabel awal; test kondisi; increment/decrement)
for (let i = 1; i < 5; i++) {
    console.log(i); // output : 1 2 3 4
}

// for in
// sering digunakan untuk object (bisa juga untuk array)
const person = {
    name : 'Who Knows',
    age : NaN,
    gender : null
};

for (const objek in person) {
    console.log(`${objek} : ${person[objek]}`);
}
/*
 * output :
 * name : Who Knows
 * age : NaN
 * gender : null
 */

// for of
// lebih simple, biasa digunakan untuk array, string, set, dan map
const array = [1, 2, 3, 4, 5];

for(const num of array) {
    console.log(num); // output : 1 2 3 4 5
}

// while
// while akan terus berjalan selama kondisi bernilai true
let i = 1;

while (i < 5) {
    console.log(i); // output : 1 2 3 4
    i++;
}

// do while
// do while akan menjalankan kode sekali, baru mengecek kondisi
let j = 1;

do {
    console.log(j);
    i++
} while (j < 5);

// control statement
// break
// break digunakan untuk menghentikan perulangan
for (let i = 1; i < 5; i++) {
    if (i == 3) break;
    console.log(i); // output : 1 2
}

// continue
// continue digunakan untuk melanjutkan perulangan
for (let i = 1; i < 5; i++) {
    if (i == 3) continue;
    console.log(i); // output : 1 2 4
}