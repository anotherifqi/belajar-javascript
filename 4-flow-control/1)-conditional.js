// conditional flow adalah cara untuk menentukan kode dieksekusi atau dilewatkan
// terdapat 2 conditional flow, yaitu if statement dan switch statement

// if statement
const gajian = true;

if (gajian === true) {
    console.log(`Waktunya anda gajian`);
} else if (gajian === false) {
    console.log(`Anda belum gajian`);
} else {
    console.log(`Nilai Error`);
}

// ternary operator (versi sikntaks lebih ringkas)
// if dilambangkan sebagai ?
// else dilambangkan sebagai :
const isDiscount = true;
const price = 10000;
const isMember = true;
const discount = isMember ? 0.1 : 0;

console.log(isDiscount);

console.log(`Anda mendapatkan discount sebesar ${discount * price}`); // output : Anda mendapatkan discount sebesar 1000

// switch statement
const fruit = 'Banana';

switch (fruit) {
    case 'Banana':
        console.log('I am a banana');
        break;
    case 'Orange':
        console.log('I am a orange');
        break;
    case 'Apple':
        console.log('I am a apple');
        break;
    default:
        console.log('I am not a fruit, i am a programmer');
} // output : I am a banana
