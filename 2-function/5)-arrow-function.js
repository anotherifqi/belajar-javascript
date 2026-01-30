// arrow function menghilang keyword 'function'
// sebagai gantinya menambahkan tanda panah (=>) setelah parameter

const hello = (name) => {
    console.log(`hello, ${name}!`);
}

hello('rifqi'); // output : hello, rifqi!

// arrow function juga bisa ditulis lebih sederhana
const convertRingkas = (temp) => temp * 9 / 5 + 32;

// program diatas sama dengan program di bawah
function convertNormal(temp) {
    return temp * 9 / 5 + 32;
}

console.log(convertRingkas(90)); // output : 194
console.log(convertRingkas(90)); // output : 194