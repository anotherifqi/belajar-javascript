// rest operator digunakan ketika argument pada function terlalu banyak
// rest operator berfungsi agar kode menjadi lebih bersih
// rest operator pada function (rest parameter) menerima argument dalam bentu array
// menggunakan rest parameter adalah dengan menambahkan titik 3 (...)

function myFunction(type, ...name) {
    console.log(`type: ${type}`); // output : type: Student
    console.log(`total: ${name.length}`); // output : total: 3
    console.log(`name: ${name}`); // output : name: Rafy,Fikri,Dimas
}

myFunction('Student', 'Rafy', 'Fikri', 'Dimas');

// destructuring array
const favorites = ['Nasi Goreng', 'Mie Goreng', 'Ayam Bakar', 'Tahu', 'Tempe'];
const [firstFav, secondFav, ...optionalFav] = favorites;

console.log(firstFav); // output : Nasi Goreng
console.log(secondFav); // output : Mie Goreng
console.log(optionalFav); // output : [ 'Ayam Bakar', 'Tahu', 'Tempe' ]