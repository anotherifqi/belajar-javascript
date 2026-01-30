// style guide adalah aturan penulisan kode yang harus diikuti
// style guide berguna agar setiap orang tidak menulis kode dengan gayanya sendiri
// beberapa style guide yang harus diketahui sebagai berikut

// 1. tidak ada komentar inline
// SALAH
var wrongFoo = 4; // other things

function getWrongNumber() {
    return 4; // chosen by fair dice rool
}

// BENAR
// other things
var trueFoo = 4;

function getTrueNumber() {
    // chosen by fair dice rool
    return 4;
}

// 2. camelCase untuk penamaan
// SALAH
const my_favorit_color = 'hitam';

function hello_world() {
    console.log('hello, world');
}

// BENAR
const myFavoritColor = 'hitam';

function helloWorld() {
    console.log('hello,world');
}

// 3. utamakan const untuk deklarasi variabel
// SALAH
let a = 1;
var b = 2;

// BENAR
const c = 3;
const d = 4;

// 4. selalu gunakan kurung kurawal 
// SALAH
const wrongCondition = true;

if (wrongCondition) console.log('benar');

// BENAR
const trueCondition = true;

if (trueCondition) {
    console.log('benar');
}

// 5. tidak ada assignment berlipat ganda
// SALAH
let A = B = C = 5;

const first = last = 'name';

A = B = 3;

// BENAR
let D = 5;
let E = 5;
let F = 5;

const depan = 'name';
const belakang = 'name';

D = 3;
E = 3;