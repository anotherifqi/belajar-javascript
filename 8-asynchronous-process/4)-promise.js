// ketika proses program lebih dari 2 async process, kode akan makin menjorok ke dalam dan lebih sulit dipahami (callback hell)
// promise adalah sebuah object khusus untuk menentukan keberhasilan atau kegagalan dari proses aynchronous

// promise bekerja dengan 3 buah state (kondisi)
// 1. pending
//    kondisi awal proses berjalan, belun ada hasil yang diharapkan

// 2. fulfilled
//    kondisi keberhasilan proses dan mengembalikan nilai positif

// 3. rejected
//    knondisi kegagalan proses dan membawa alasan/data mengenai masalah tersebut

import { promiseDoSomething } from "./coffee.js";

function onFulfilled(doSomethingData) {
    // ketika proses berhasil (fulfilled)
    console.log(doSomethingData);
}

function onRejected(doSomethingError) {
    // ketika proses gagal (rejected)
    console.log(doSomethingError);
}

// *setTimeout() selama 7 detik agar outputnya rapih
setTimeout(() => {
    promiseDoSomething().then(onFulfilled, onRejected);
}, 7_000)


// then adalah method khusus milik object promise
// then menangani atau menerima hasil dari proses asinkron
// isi dari promiseDoSomthing() berada di file coffee.js

// chaining
// chaining adalah teknik menyambung operasi secara berurutan
// chaining bisa dibilang merankai promise satu ke promise berikutnya melalui .then()

// .then()
// .then() adalah metode untuk menghasilkan promise baru untuk dijalankan ketik promise sebelumnya berhasil (fulfilled)

// .catch()
// .catch() adalah metode untuk menangkap error ketika promise dijalankan (rejected)
// .catch() menangkap error dari promise awal hingga .then() terakhir (sebelum .catch())

import { promiseMakeCoffe, promiseSendCoffe } from "./coffee.js";

const order = 'kopi espresso';

console.log(`saya memesan ${order} di kafe.`);

promiseMakeCoffe(order)
    .then((value) => {
            return promiseSendCoffe(value);
        }
    )
    .then((value) => {
            console.log(`pramusaji memberikan ${value} pesanan.`);
            console.log(`saya mengapatkan ${value} dan menghabiskannya.`);
        }
    )
    .catch((error) => {
        console.error(error.message);
        }
    );

// jika fulfilled semua, outputnya akan seperti berikut

/*
    output :
    saya memesan kopi espresso di kafe.
    mohon menunggu. pramusaji sedang membuatkan kopi dalam 2 detik
    pramusaji selesai membuat kopi.
    pramusaji sedang mengantarkan kopi pesanan
    pramusaji sudah sampai ke meja.
    pramusaji memberikan kopi espresso pesanan.
    saya mengapatkan kopi espresso dan menghabiskannya.
 */