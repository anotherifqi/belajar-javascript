// dalam dunia FP (functional programming) tidak ada 'for' atau 'while'
// jika menggunakan for dan while, dibutuhkan perubahan data pada variabel semacam counter atau 'i'
// hal tersebut bertolak belakang dengan prinsip immutability (tidak boleh berubahnya data)

// rekursi (recursive) adalah teknik dimana fungsi memanggil dirinya sendiri sampai mencapai kondisi tertentu untuk keluar dari perulangan

// menggunakan for loops
function generateArray(n) {
    const result = [];
    for (let i = 0; i <= n; i++) result.push(i);
    return result;
}

const myArray = generateArray(5);

// menggunakan rekursi
function rekursiGenerateArray(n) {
    if (n < 0) return []; // base case

    return [...rekursiGenerateArray(n-1), n];
}

const rekursiMyArray = rekursiGenerateArray(5);

console.log(myArray);           // output : [ 0, 1, 2, 3, 4, 5 ]
console.log(rekursiMyArray);    // output : [ 0, 1, 2, 3, 4, 5 ]

// namun rekursi tersebut kurang efektif jika datanya lebih banyak karena call stack yang terlalu banyak
// rekursi tail lebih efektif karena optimalisasi call-stack
// rekursi diatas merupakan rekursif non-tail

// versi rekursi tail
function tailGenerateArray(n) {
    if (n < 0) return acc;

    return rekursiGenerateArrayTail(n - 1, [n, ...acc]);
}
