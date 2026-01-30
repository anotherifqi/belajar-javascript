// high-order function (HOF)
// adalah fungsi yang menerima fungsi lainnya sebagai argumen dan/atau mengembalikan fungsi lain

function apply(operation, ...args) {
    return operation(...args)
}

function sum(a, b, c) {
    return a + b + c;
}

function discount(disc, value) {
    return value - ((disc / 100) * value)
}

const productPrice = apply(sum, 100, 200, 200);
const withDiscount25 = apply(discount, 25, productPrice);

console.log(`product price: ${productPrice}`);      // output : product price: 500
console.log(`with discount 25%: ${withDiscount25}`);// output : with discount 25%: 375


// HOF dapat menerapkan teknik currying dalam membuat fungsi
function adjective(kata1) {
    return (kata2) => {
        return `${kata2} ${kata1}`;
    };
}

const keren = adjective('keren');
const bagus = adjective('bagus');

console.log(keren('unsoed'));       // output : unsoed keren
console.log(bagus('informatika'));  // output : informatika bagus


// HOF juga bisa digunakan untuk komposisi fungsi
function tambahSatu(x) {
    return x + 1;
}

function pangkat(x) {
    return x * x;
}

function komposisi(f, g) {
    return x => {
        return f(g(x));
    };
}

const tambahSatuDanPangkat = komposisi(pangkat, tambahSatu);
const pangkatDanTambahSatu = komposisi(tambahSatu, pangkat);

console.log(tambahSatuDanPangkat(2)) // output : 9
console.log(pangkatDanTambahSatu(2)) // output : 5

// secara tidak sadar, biasanya sudah memanfaatkan teknik HOF
// contoh seperti Array.map
// fungsi Array.map digunakan untuk mengembalikan array baru yang hasilnya adalah nilai setiap pemanggilan elemen array asli

const angka = [1, 2, 3, 4];

const kaliDua = angka.map(num => num * 2);

console.log(kaliDua); //output : [ 2, 4, 6, 8 ]