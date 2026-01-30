// ketika membuat program pasti akan mendapatkan error, baik jaringan, membaca file system, kueri database, dan sebagainya
// untuk mengatasi kegagalan bisa menggunakan callback error

import { errorHandlingMakeCoffee, errorHandlingSendCoffee } from "./coffee.js";

const order = 'kopi espresso';

console.log(`saya memesan ${order} di kafe.`);

errorHandlingMakeCoffee(order, (makeCoffeeError, makeCoffeeData) => {
    if (makeCoffeeError) {
        console.error(makeCoffeeError);
        return;
    }

    errorHandlingSendCoffee(makeCoffeeData, (sendCoffeeError, sendCoffeeData) => {
        if (sendCoffeeError) {
            console.error(sendCoffeeError);
            return;
        }

        console.log(`pramusaji memberikan ${sendCoffeeData} pesanan.`);
        console.log(`saya mendapatkan ${sendCoffeeData} dan menghabiskannya.`);
    });
});

// jika normal maka outputnya akan seperti ini
/*
 *  output :
 *  saya memesan kopi espresso di kafe.
 *  mohon menunggu. pramusaji sedang membuatkan kopi dalam 5 detik.
 *  pramusaji selesai membuat kopi.
 *  pramusaji sedang mengantarkan kopi pesanan.
 *  pramusaji sudah sampai ke meja.
 *  pramusaji memberikan kopi espresso pesanan.
 *  saya mendapatkan kopi espresso dan menghabiskannya.
 */

// jika error ditengah jalan, maka program akan berhenti dan menunjukkan notifikasi error

// penerapan callback dengan memanfaatkan salah satu Node.Js API, yaitu fs untuk membaca file system.

import { readFile } from 'fs';

setTimeout(() => {
    readFile('./sample.txt', (error, data) => {
    if (error) {
        console.log(error);
        return;
    }

    const greeting = data.toString()
        .replace('%name%', 'everyone')
        .replace('%your_name%', 'rifqi');

        console.log(greeting); // output : hello everyone, my name is rifqi.
})
}, 12_000);
