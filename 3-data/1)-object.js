// object adalah kumpulan pasangan key-value dan bukan tipe data primitif
// primitif yaitu ketika hanya menyimpan satu jenis data saja
// object dalam bahasa lain disebut hash-table, map, dictionary

const univ = {};
const user = {
    name : 'Rifqi',
    age : 19,
    major : 'Informatika',
};
// key merupakan bagian di kiri(name, age, major)
// value merupakan bagian di kanan(Rifqi, 19, Informatika)

// cara memanggilnya yaitu dengan menuliskan nama object dan key nya
console.log(user.name); // output : Rifqi
console.log(user['age']);  // output : 19

// selain itu nilai properti object bisa diakses melalui object destructuring
// destructuring adalah sintaks untuk mengeluarkan properti objeck ke dalam variabel
const { name, major } = user;
console.log(major); // output : Informatika

// cara mengubah nilai properti object
user.major = 'infor';
console.log(user.major); // output : infor

// menghapus properti object
delete user.major;
console.log(user); // output : { name: 'Rifqi', age: 19 }