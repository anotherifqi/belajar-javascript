// asynchronous process adalah proses yang berjalan secara asinkrong (tidak serentak)
// konsep ini membuat mesin dapat menjalankan tugas lain sembari menunggu proses asinkron selesai

const estimationTime = 10_000;

setTimeout(() => {
    console.log('hello, world!');
}, estimationTime);

// program akan memberi output hello world setelah estimationTime (10 detik)

import { makeCoffee } from "./coffee.js";

console.log('saya memesan kopi  di kafe.');

makeCoffee();

console.log('pramusaji memberikan kopi pesanan.');
console.log('saya mendapatkan kopi dan menghabiskannya.');

/*
 *  output :
 *  saya memesan kopi  di kafe.
 *  mohon menunggu, pramusaji sedang membuat kopi dalam 5 detik
 *  pramusaji memberikan kopi pesanan.
 *  saya mendapatkan kopi dan menghabiskannya.
 *  pramusaji selesai membuat kopi.
 */

// output 'pramusaji selesai membuat kopi.' muncul setelah 5 detik walaupun dipanggil lebih dulu