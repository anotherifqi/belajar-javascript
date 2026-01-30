// function dinyatakan sebagai first-class citizen
// function sebagai first-class memiliki beberapa metode pemanggilan


function kali(a, b) {
    return a * b;
}

function hitung(operation, numA, numB) {
    return operation(numA, numB);
}

const result = hitung(kali, 2, 4);
// pada kode tersebut memanggil function hitung
// ketika function hitung dia memanggil function kali untuk dikali
// hasil dari function kali disimpan pada variabel result


console.log(result); // output : 8
