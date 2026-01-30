// pada saat menulis program pasti akan error
// bisa expcected error maupun unexpected error

// throwing error
// program akan mengalami crash ketika terjadi sesuatu diluar dugaan
const price = 100;
const paid = 80;

if (paid > price) {
    throw new Error('Uang tidak cukup'); // program akan mengalami crash dan memunculkan pesan 'Uang tidak cukup'
}

console.log('hello, world!');

// catching error
// try-catch
// try adalah blok kode yang menangani error
// catch adalah blok kode yang akan dijalankan ketika terjadi error
try {
    console.log('memulai program');
    throw Error('error'); // program akan mengalami crash/error dan lanjut ke catch
    console.log('mengakiri program program'); // blok kode ini akan diabaikan
} catch (hayyuk) {
    console.log('karena ada error, blok ini akan dieksekusi');
}
/*
    output :
    memulai program
    karena ada error, blok ini akan dieksekusi
*/
// finally
// blok kode yang berada di akhir try-catch
// finally akan tetap dijalankan baik error maupun tidak
try {
    console.log('Ini try block');
    throw new Error('Error: Program berhenti');
} catch (err) {
    console.log('Ini catch block');
} finally {
    console.log('Ini finally block');
}
/*
    output:
    Ini try block
    Ini catch block
    Ini finally block
*/
