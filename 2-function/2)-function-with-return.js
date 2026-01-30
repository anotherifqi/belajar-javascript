// function with return akan mengembalikan nilai ketika function selesai
// nilai dari hasil program fucntion harus disimpan pada variabel program utama

function tambah(a, b) {
    let hasil = a + b;
    return hasil;
    console.log(hasil); // tidak akan terbaca
}
// program function akan otomatis berhenti ketika sudah mencapai return statement
// statement yang berada setelah return tidak akan dijalankan

let jumlah = tambah(5, 10);

console.log(jumlah); // output : 15