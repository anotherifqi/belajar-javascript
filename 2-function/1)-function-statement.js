// function
// function dibuat agar lebih rapih dan efisien ketika membuat program
// function digunakan untuk pekerjaan yang repetitif

// function statement terdiri dari identifier, keyword, parameter
function hello() {
    console.log(`hello, world!`);
}
// pada program tersebut identifiernya 'hello', keywordnya 'function', dan parameternya tidak ada

hello();

// function memiliki parameter untuk menghitung suatu program
// parameter dianggap variabel pada function tersebut

// ketika parameternya kosong (undefined/null), maka nilai temperature diisi 50
function convert(temperature = 50) {
    const finalTemp = (9 / 5) * temperature + 32;

    console.log('Hasil konversi:', finalTemp);
}

const tempCelsius = 90;


console.log(convert); // output : [Function: convertCelciusToFahrenheit]

convert(tempCelsius); // output : Hasil konversi: 194
convert(); // output : Hasil konversi: 122

// function expression
// function expression adalah function yang disimpan ke dalam variabel
const sayHello = function (name) {
    console.log(`Hello, ${name}!`);
};

