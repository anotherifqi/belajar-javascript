// array adalah struktur data yang menyimpan kumpulan data yang terurut
// array pada javascript bersifat dinamis, yaitu panjang array bisa diubah
// perbedaan dengan object yaitu object iru tidak terurut

// array juga merupakan sebuah object
const aarray = [1, 2, 3];

console.log(typeof aarray); // output : object

// array memiliki properti length untuk mengetahui panjang array
console.log(aarray.length);

// cara membuat array

// array literal
const users = [];
console.log(users) // output : []
console.log(users.length) // output : 0
users.push('Rifqi', 'Khoerulli');
console.log(users.length) // output : [2]

// array from
const foo = Array.from('foo');
console.log(foo); // output : [ 'f', 'o', 'o' ]

// array from juga dimanfaatkan untuk menyalin array
const pengguna = ['John', 'Jane', 'Jack', 'Jill'];
const customer = Array.from(pengguna);
console.log(customer); // output : [ 'John', 'Jane', 'Jack', 'Jill' ]

// mengakses element array
const myNum = [6, 7, 67];
console.log(myNum[0]); // output : 6

// mengubah element array
myNum[2] = 10;
console.log(myNum); // output : [ 6, 7, 10 ]

// !!! indeks array selalu dimulai dari 0 !!!
// jika indeks yang diakses melebihi panjang array, maka akan mengembalikan nilai undefined
console.log(myNum[3]); // output : undefined

// menambahkan element array
myNum.push(20);
console.log(myNum); // output : [ 6, 7, 10, 20 ]

// menghapus element array (delete, splice)
// pada delete hanya menghilangkn element saja, panjang dari array masih sama
delete myNum[3];
console.log(myNum); // output : [ 6, 7, 10, <1 empty item> ]


// pada splice menghilangkan element dan menggeser element yang ada di kanan
// pada splice membutuhkan 2 parameter
// parameter pertama yaitu indeks berapa yang ingin dihapus
// parameter kedua yaitu jumlah elemnt yang ingin dihapus (geser ke kanan)
myNum.splice(2, 2);
console.log(myNum); // output : [ 6, 7 ]

// menghapus element array 2.0 / kurang efisien (shift, pop)
// shift menghilangkan element pertama
myNum.push(8, 9, 10);
myNum.shift();
console.log(myNum); // output : [ 7, 8, 9, 10 ]

// pop menghilangkan element terakhir
myNum.pop();
console.log(myNum); // output : [ 7, 8, 9 ]

// array destructuring
const name = ['Rifqi', 'Khoerulli' ];
const [firstName, lastName] = name;
console.log(firstName); // output : Rifqi
console.log(lastName); // output : Khoerulli

// array method (reverse, sort)
// reverse
const hello = ['hello', 'world!'];
hello.reverse();
console.log(hello); // output : [ 'world!', 'hello' ]

// sort
const randomNum = [4, 1, 5, 2, 6, 3];
randomNum.sort();
console.log(randomNum); // output : [ 1, 2, 3, 4, 5, 6 ]


