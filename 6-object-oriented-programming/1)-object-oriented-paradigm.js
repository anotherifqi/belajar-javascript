// object-oriented programming (OOP) adalah paradigma pemograman dengan pendekatan object
// object berinteraksi satu sama lain untuk membentuk keseluruhan program
// object merupakan representasi dari entitas

// object terdiri dari atribut (property) dan perilaku (method)
// property adalah informasi tentang object
// method adalah aksi atau perilaku yang dilakukan oleh object

// contoh
// object (entitas) : kucing
// property (atribut) : warna kulis, jenis ras, nama, dan umur
// method (perilaku) : berlari, tidur, makan, dan mencakar

// paradigma oop membuat agar tidak ada duplikasi kode ketika objektnya banyak
// object dan class
// object adalah bentuk dari entitas
// class adalah blueprint untuk object

// constructor function
function Person(name, age) {
    this.name = name;
    this.age = age;
}

Person.prototype.eat = function(doing) {
    console.log(`${this.name} is ${doing}`);
}


const person1 = new Person('alice', 30);

console.log(person1.name);  // output : alice
person1.eat('eating');              // output : alice is eating


// javascript tidak mengennal class, melainkan berbasis prototype
// ES6 hadir agar kode javascript mirip dengan bahasa lain yang berbasis class (namun tetap berbasis prototype)
console.log('------- ES6 -------');

class Orang {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    are(profesi) {
        console.log(`${this.name} is ${profesi}`);
    }
}

const orang1 = new Orang('wahyu', 30);

console.log(orang1.name); // output : wahyu
orang1.are('gamer'); // output : wahyu is gamer

// sintaks class tersebut tidak class secara langsung, itu hanyalah constructor function yang dimanipulasi kodenya
// tipe dari class tersebut tetap function
console.log('-------------------');

console.log(typeof Person); // output : function
console.log(typeof Orang); // output : function