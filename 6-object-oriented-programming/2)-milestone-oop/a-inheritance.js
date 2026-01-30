// inheritance adalah pewarisan property dan method dari class ke kelas lain
// atau bisa dibilang menghubungkan dengan class utama
// class pewaris disebut SuperClass atau Parent Class
// class yang diwarisi disebut SubClass atau Childer Class

// SuperClass
class Smartphone {
    constructor(color, brand, model) {
        this.color = color;
        this.brand = brand;
        this.model = model;
    }

    charging() {
        console.log(`charging ${this.brand} ${this.model}`);
    }
}

// SubClass
class Android extends Smartphone {
    splitScreen() {
        console.log('android have a split screen');
    }
}
class iOs extends Smartphone {
    airDrop() {
        console.log('iOs have a behavior airdrop');
    }
}

const android = new Android('black', 'Samsung', 'S25 Ultra');
const ios = new iOs('white', 'iPhone', '17 Pro Max');

console.log('---- ANDROID ----');

android.charging();     // output : charging Samsung S25 Ultra
android.splitScreen();  // output : android have a split screen

console.log('------ IOS ------');

ios.charging(); // output : charging iPhone 17 Pro Max
ios.airDrop();  // output : iOs have a behavior airdrop

// instanceof
// digunakan untuk menguji suatu object merupakan instance dari sebuah class (constructor function)
console.log('-- INSTANCE OF --');

console.log(ios instanceof Smartphone);     // output : true
console.log(android instanceof Smartphone); // output : true