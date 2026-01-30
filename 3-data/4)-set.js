// set adalah struktur data paling spesial
// set mirip seperti array, tapi data di dalam set tidak boleh sama
// set tidak memiliki key dan index

const number = new Set([5, 4, 2, 3, 1]);

// menambah nilai (add)
// add hanya bisa menambahkan 1 argument
number.add(7);
number.add(6);

// jika menambahkan  nilai yang sama, set hanya menyimpan sekali saja
number.add(6);

console.log(number); // output : Set(7) { 5, 4, 2, 3, 1, 7, 6 }

// mengakses nilai (looping)
// karena set tidak memiliki indeks, maka pemanggilan nilainya menggunakan looping

// for loops
for (const num of number) {
    console.log(num); // output : 5 4 2 3 1 7 6
}

// foreach loops
number.forEach((num) => console.log(num)); // output : 5 4 2 3 1 7 6

// menghapus nilai (delete)
// parameter yang dibutuhkan untuk menghapus set yaitu nilai yang ingin dihapus, bukan indexnya
number.delete(7);
console.log(number); // output : Set(6) { 5, 4, 2, 3, 1, 6 }