export function makeCoffee() {
    const estimationTime = 5_000;

    const inSecond = Math.ceil(estimationTime / 1000);
    console.log(`mohon menunggu, pramusaji sedang membuat kopi dalam ${inSecond} detik`);

    setTimeout(() => {
        console.log('pramusaji selesai membuat kopi.')
    }, estimationTime);
}


// CALLBACK

export function callbackMakeCoffee(callback) {
    const estimationTime = 5_000;
    const inSecond = Math.ceil(estimationTime / 1000);

    console.log(`mohon menunggu. pramusaji sedang membuat kopi dalam ${inSecond} detik.`);

    setTimeout(() => {
        console.log('pramusaji selesai membuat kopi.');

        callback();
    }, estimationTime);
}

export function callbackSendCoffee(callback) {
    const estimationTime = 2_000;

    console.log('pramusaji sedang mengantarkan kopi pesanan');

    setTimeout(() => {
        console.log('pramusaji sudah sampai ke meja.');
        callback();
    }, estimationTime);
}


// ERROR HANDLING

export function errorHandlingMakeCoffee(name, callback) {
    const estimationTime = 5_000;
    let isSuccess = false;
    const inSecond = Math.ceil(estimationTime / 1000);

    console.log(`mohon menunggu. pramusaji sedang membuatkan kopi dalam ${inSecond} detik.`);

    setTimeout(() => {
        const number = Math.random();
        if (number > 0.3) {
            isSuccess = true;
        }

        if (!isSuccess) {
            callback(new Error('gagal membuatkan kopi.'), null);
            return;
        }

        console.log('pramusaji selesai membuat kopi.');
        callback(null, name);
    }, estimationTime);
}

export function errorHandlingSendCoffee(name, callback) {
    const estimationTime = 2_000;
    let isSuccess = false;

    console.log('pramusaji sedang mengantarkan kopi pesanan.');
    setTimeout(() => {
        const number = Math.random();
        if (number > 0.3) {
            isSuccess = true;
        }

        if (!isSuccess) {
            callback(new Error('gagal mengantarkan kopi.'), null);
            return;
        }

        console.log('pramusaji sudah sampai ke meja.');
        callback(null, name);
    }, estimationTime)
}


// PROMISE & ASYNC/AWAIT

// bentuk dasar
function promiseExecutor(resolve, reject) {
    setTimeout(() => {
        console.log('melakukan sesuatu sebelum promise diselesaikan.');

        // penentu hasil
        const number = Math.random();

        // nilai fulfillment dari prommise
        if (number > 0.5) {
            resolve('you did it!');
        }

        // nilai rejection dari promise
        else {
            reject(new Error('sorry, something went wrong!'));
        }
    }, 2_000);
}

export function promiseDoSomething() {
    return new Promise(promiseExecutor);
}

// coffee
export function promiseMakeCoffe(name) {
    return new Promise((resolve, reject) => {
        const estimationTime = 2_000;
        let isSuccess = false;
        const inSecond = Math.ceil(estimationTime / 1000);

        console.log(`mohon menunggu. pramusaji sedang membuatkan kopi dalam ${inSecond} detik`);

        setTimeout(() => {
            const number = Math.random();

            if (number > 0.3) {
                isSuccess = true;
            }

            if (!isSuccess) {
                reject(new Error('maaf, kopi gagal dibuatkan.'));
                return;
            }

            console.log('pramusaji selesai membuat kopi.');
            resolve(name);
        }, estimationTime);
    });
}

export function promiseSendCoffe(name) {
    return new Promise((resolve, reject) => {
        const estimationTime = 1_000;
        let isSuccess = false;

        console.log('pramusaji sedang mengantarkan kopi pesanan');

        setTimeout(() => {
            const number = Math.random();

            if (number > 0.3) {
                isSuccess = true;
            }

            if(!isSuccess) {
                reject(new Error('maaf, kopi gagal diantarkan.'));
                return;
            }

            console.log('pramusaji sudah sampai ke meja.');
            resolve(name)
        }, estimationTime);
    });
}