// immutability adalah konsep untuk menjaga nilai agar tidak bisa diubah
// tujuannya untuk menghindari segala perubahan tag terduga yang menjadi akar permasalahan (bug)
// dengan prinsip immutability untuk mengubah data yaitu mengembalikan salinan baru
// terdapat fungsi-fungsi 'bahaya' yang harus diperhatikan ketika menerapkan prinsip immutability

// mutator function (fungsi yang mengubah data)
// 1. Array.push    : menambahkan elemen di akhir dari sebuah array.
// 2. Array.pop     : menghapus elemen terakhir dari sebuah array.
// 3. Array.shift   : menghapus elemen pertama dari sebuah array.
// 4. Array.unshift : menambahkan elemen di awal dari sebuah array.
// 5. Array.splice  : menambahkan atau menghapus elemen di posisi tertentu dari sebuah array.
// 6. Array.reverse : membalikkan urutan elemen dari sebuah array.
// 7. Array.sort    : mengurutkan elemen dari sebuah array.
// 8. Object.assign : memodifikasi properti dari object.

function max(arrayOfNumbers) {
    return arrayOfNumbers
        .sort((a, b) => a - b)
        .pop();
}

const numbers = [10, 23, 7, 65, 32, 17];
const largest = max(numbers);

console.log(largest); // output : 65
console.log(numbers); // output : [ 7, 10, 17, 23, 32 ]

// nilai dari array numbers berubah ketika melakukan fungsi .sort() dan .pop()


function registerEmail(person, email) {
    return Object.assign(person, { email });
}

const person = {
    name: 'rifqi',
    username: 'anotherifqi'
};

const personWithEmail = registerEmail(person, '@rifqi.com');

console.log(person);            // output : { name: 'rifqi', username: 'anotherifqi', email: '@rifqi.com' }
console.log(personWithEmail);   // output : { name: 'rifqi', username: 'anotherifqi', email: '@rifqi.com' }

// nilai object person berubah ketika menggunakan fungsi Object.assign

// untuk mengataasi hal tersebut solusinya adalah duplikasi menggunakan spread operator
console.log('---------- DUPLICATE ----------')
function dupMax(dupArrayOfNumbers) {
    return [...dupArrayOfNumbers]
        .sort((a, b) => a - b)
        .pop();
}

const dupNumbers = [8, 9, 4, 10, 67, 45];
const dupLargest = dupMax(dupNumbers);

console.log(dupNumbers); // output : [ 8, 9, 4, 10, 67, 45 ]
console.log(dupLargest); // output : 67

function dupRegisterEmail(person, email) {
    return { ...person, email };
}

const dupPerson = {
    name: 'rifqi',
    username: 'anotherifqi'
};
const dupPersonWithEmail = dupRegisterEmail(person, '@khoerulli.com');

console.log(dupPerson);         // output : { name: 'rifqi', username: 'anotherifqi' }
console.log(dupPersonWithEmail);// output : { name: 'rifqi', username: 'anotherifqi', email: '@khoerulli.com' }

// data asli tidak berubah karena hanya mengubah data duplikat menggunakan spread operator

console.log('--- IMMUTABLE ARRAY METHODS ---');
// IMMUTABLE ARRAY METHODS
// 1. Array.map()
//    fungsi tersebut dapat dipanggil dari sebuah data bertipe array dan menerima satu buah callback function
//    callback function akan dipanggil sebanyak jumlah panjang array dan memiliki akses pada index array sesuai iterasi
//    contoh: iterasi 1 memiliki akses nilai index array 0, dan seterusnya
console.log('---------- ARRAY MAP ----------');

const normalName = ['Harry', 'Ron', 'Jeff', 'Thomas'];
const nameWithExclamation = normalName.map((name) => `${name}!`);

console.log(normalName);            // output : [ 'Harry', 'Ron', 'Jeff', 'Thomas' ]
console.log(nameWithExclamation);   // output : [ 'Harry!', 'Ron!', 'Jeff!', 'Thomas!' ]


// 2. Array.filter()
//    fungsi ini berguna untuk filtering terhadap nilai array untuk menghilangkan beberapa item pada array
//    cara kerjanya mirip seperti Array.map(), namun callback functionnya harus mengembalikan boolean
//    contoh: index 0 memiliki nilai boolean false, maka tidak masuk proses filtering
console.log('--------- ARRAY FILTER --------');

// contoh 1 Array.filter()
function truthArray(array) {
    return [...array]
        .filter((item) => Boolean(item));
}

const myArray = [1, '', 'hello', 0, undefined, null, 'world', 14];
const myTruthArray = truthArray(myArray);

console.log(myArray);       // output : [ 1, '', 'hello', 0, undefined, null, 'world', 14 ]
console.log(myTruthArray);  // output : [ 1, 'hello', 'world', 14 ]

// contoh 2 Array.filter()
const student = [
    {
        name: 'Harry',
        score: 60
    },
    {
        name: 'James',
        score: 88
    },
    {
        name: 'Ron',
        score: 90
    },
    {
        name: 'Bethy',
        score: 75
    }
];

const eligible = student.filter((student) => student.score >  85);

console.log(student);   // output : [ { name: 'Harry', score: 60 }, { name: 'James', score: 88 }, { name: 'Ron', score: 90 }, { name: 'Bethy', score: 75 } ]
console.log(eligible);  // output : [ { name: 'James', score: 88 }, { name: 'Ron', score: 90 } ]


// 3. Array.reduce()
//    fungsi ini digunakan untuk mengembalikan output satu nilai saja
//    biasanya untuk menghitung total nilai, skor, harga, dan lain-lain
//    bentuk dasarnya itu Array.reduce((accumulator, currentValue) => ....., [initialValue])
//    tidak peduli nama dari argumen parameter, yang penting urutan argumennya
console.log('--------- ARRAY REDUCE --------');

const totalScore = student.reduce((acc, student) => acc + student.score, 0);
console.log(totalScore); // output : 313

// 4. Object.freeze
//    fungsi ini digunakan untuk membekukan nilai object agar tidak bisa diubah
//
console.log('-------- OBJECT FREEZE --------');

const user = {
    name: 'rifqi',
    email: '@khoerulli.com'
};

const complexUser = {
    name: 'rifqi',
    email: '@khoerulli.com',
    address: {
        city: 'Purwokerto Barat',
        zip: '53135'
    }
};

Object.freeze(user);
Object.freeze(complexUser);

user.name = 'khoerulli';
delete user.email;

console.log(user.name);     // output : rifqi
console.log(user.email);    // output : @khoerulli.com

complexUser.name = 'khoerulli';
complexUser.address.city = 'tegal';

console.log(complexUser.name);          // output : rifqi
console.log(complexUser.address.city);  // output : tegal

//    Object.freeze hanya membekukan tingkat pertama dari objek
//    untuk membuat object benar-benar tidak bisa diubah (immutable), perlu membekukan setiap objek yang menjadi properti secara rekursi

function deepFreeze(object) {
    Object.keys(object).forEach((name) => {
        const prop = object[name];
        if (typeof prop == 'object' && prop !== null) {
            deepFreeze(prop);
        }
    });

    return Object.freeze(object);
}

const moreComplexUser = {
    name: 'hanry',
    email: '@vecna.com',
    preferences: {
        newsletter: true,
        notification: 'weekly',
        address: {
            city: 'New York',
            zip: '10001'
        }
    }
};

deepFreeze(moreComplexUser);

moreComplexUser.preferences.address.city = 'Los Angeles';

console.log(moreComplexUser.preferences.address.city); // output : New York