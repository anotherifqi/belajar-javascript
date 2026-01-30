// concurrency dengan promise adalah teknik menjalankan beberapa operasi asynchronous secara bersamaan (overlapping in time) dengan promise
// concurrency digunakan ketika promise dibuat dan dijalankan secara bersamaan
// hasilnya dikumpulkan atau dipilih dengan method tertentu
// ada beberapa kombinasi untuk promise, seperti Promise.all, Promise.allSettled, Promise.any, Promise.race
// namun yang dibahas kali ini adalah Promise.all dan Promise.allSettled

function fetchUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.3) {
                reject(new Error('ga bisa ngambil pengguna pak!!'));
                return;
            }

            resolve('rifqigapapa');
        }, 1000);
    });
}

function fetchTransaction() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.3) {
                reject(new Error('ga bisa ngambil transaksi pak!!'));
                return;
            }

            resolve('10.000');
        }, 1000);
    });
}

function fetchNotification() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.3) {
                reject(new Error('ga bisa ngambil notifikasi pak!!'));
                return;
            }

            resolve('pembayaran berhasil!!');
        }, 1000);
    });
}

// Promise.all
// Promise.all adalah metode untuk menjalankan banyak promise dan hanya akan berhasil jika SEMUA promise berhasil
// jika SALAH SATU saja gagal, maka SELURUH proses dianggap gagal
console.log('------------  ALL ------------');

Promise.all([fetchUser(), fetchTransaction(), fetchNotification()])
    .then((values) => {
        console.log('dasboard siap ditambilkan');
        console.log(values);
    })
    .catch((error) => {
        console.log('dashboard gagal dimuat');
        console.error(error.message);
    });

// output berhasil :
/*
    dasboard siap ditambilkan
    [ 'rifqigapapa', '10.000', 'pembayaran berhasil!!' ]
*/

// contoh output gagal :
/*
    dashboard gagal dimuat
    ga bisa ngambil pengguna pak!!
*/



// Promise.allSettled
// Promise.allSettled adalah metode untuk menjalankan banyak promise dan akan mengembalikan laporan lengkap, baik sukses maupun gagal
// Promise.allSettled akan menjalankan seluruh Promise terlebih dahulu baru akan memberikan laporan lengkap
// jika terdapat kegagalan dalam proses, tetap akan memberi laporan

// contoh 1
Promise.allSettled([fetchUser(), fetchTransaction(), fetchNotification()])
    .then((values) => {
        console.log('------------  ALL SETTLED ------------');
        console.log('hasil request: ');
        console.log(values);
    })

// contoh output :
/*
hasil request:
[
    {
        status: 'rejected',
        reason: Error: ga bisa ngambil pengguna pak!!
            at Timeout._onTimeout (e:\coding\javascript with dicoding\tempCodeRunnerFile.js:11:24)
            at listOnTimeout (node:internal/timers:605:17)
            at process.processTimers (node:internal/timers:541:7)
    },
    { status: 'fulfilled', value: '10.000' },
    { status: 'fulfilled', value: 'pembayaran berhasil!!' }
]
*/

// contoh 2
Promise.allSettled([fetchUser(), fetchTransaction(), fetchNotification()])
    .then((results) => {
        console.log('hasil: ');

        results.forEach((result, index) => {
            if (result.status === 'fulfilled') {
                console.log(`promise ${index} sukses: ${result.value}`);
            } else {
                console.log(`promise ${index} gagal: ${result.reason.message}`);
            }
        });
    });

// contoh output :
/*
    hasil:
    promise 0 sukses: rifqigapapa
    promise 1 sukses: 10.000
    promise 2 gagal: ga bisa ngambil notifikasi pak!!
*/