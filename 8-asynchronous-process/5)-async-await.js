// async/await adalah sintaks untuk menangani promise dengan gaya penulisan seperti kode synchronous
// proses dari async/await masih tetap asynchronous

// async untuk menandai fungsi yang selalu mengembalikan promise (didalamnya terdapat await)
// await digunakan untuk menunggu penyelesaian promise dan mengambil hasilnya

import { promiseMakeCoffe, promiseSendCoffe } from "./coffee.js";

async function main(order) {
    try {
        const make = await promiseMakeCoffe(order);
        const send = await promiseSendCoffe(make);

        console.log(`pramusaji memberikan ${send} pesanan.`);
        console.log(`saya mengapatkan ${send} dan menghabiskannya.`);

    } catch(error) {
        console.error(error);
    }
}

const order = 'kopi americano';
main(order)

// jika fulfilled semua, maka outputnya akan seperti berikut

/*
    output :
    mohon menunggu. pramusaji sedang membuatkan kopi dalam 2 detik
    pramusaji selesai membuat kopi.
    pramusaji sedang mengantarkan kopi pesanan
    pramusaji sudah sampai ke meja.
    pramusaji memberikan kopi americano pesanan.
    saya mengapatkan kopi americano dan menghabiskannya.
*/