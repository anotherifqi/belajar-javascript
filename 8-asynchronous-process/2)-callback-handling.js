// callback function adalah function yang dijadikan sebagai nilai argumen untuk function lain

// contoh 1
console.log('---------- CONTOH 1 ----------');
import { callbackMakeCoffee } from "./coffee.js";

console.log('saya memesan kopi di kafe.');

callbackMakeCoffee(() =>{
    console.log('pramusaji memberikan kopi pesanan.');
    console.log('saya mendapatkan kopi dan menghabiskannya.');
});

/*
 *  output :
 *  saya memesan kopi di kafe.
 *  mohon menunggu. pramusaji sedang membuat kopi dalam 5 detik.
 *  pramusaji selesai membuat kopi.
 *  pramusaji memberikan kopi pesanan.
 *  saya mendapatkan kopi dan menghabiskannya.
 */

// contoh 2 (lebih kompleks)
import { callbackSendCoffee } from "./coffee.js";

// *setTimeout selama 10 detik agar outputnya lebih rapih
setTimeout(() => {
    console.log('---------- CONTOH 2 ----------');

    console.log('saya memesan kopi di kafe.')
    callbackMakeCoffee(() => {
        callbackSendCoffee(() => {
            console.log('pramusaji memberikan kopi pesanan.');
            console.log('saya mendapatkan kopi dan menghabiskannya.');
        });
    });
}, 10_000);
// argumen callback dalam fungsi callbackMakeCoffe dipanggil sesaui dengan urutan penulisan callback() dalam function import
