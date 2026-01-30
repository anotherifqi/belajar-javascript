// spread operator digunakan untuk menyebarkan nilai yang ada pada object dan array
// spread operator ditandai dengan sintaks titik 3 (...)

// object
// menggabungkan
const object1 = {
    firstName : 'Rifqi',
    lastName : 'Khoerulli'
};
const object2 = {
    univ : 'Unsoed',
    major : 'Informatika'
};
const mergeObject = {...object1, ...object2};

console.log(mergeObject);
/*
output : {
    firstName: 'Rifqi',
    lastName: 'Khoerulli',
    univ: 'Unsoed',
    major: 'Informatika'
}
*/

// menyalin
const oriObject = {
    discord : 'rifqikh',
    github : 'anotherifqi'
};
const copyObject = {...oriObject};
console.log(oriObject);     // output : { discord: 'rifqikh', github: 'anotherifqi' }
console.log(copyObject);    // output : { discord: 'rifqikh', github: 'anotherifqi' }


// array
// menggabungkan
const array1 = [7, 10];
const array2 = ['Ronaldo', 'Messi'];
const mergeArray = [...array1, ...array2];
console.log(mergeArray); // output : [ 7, 10, 'Ronaldo', 'Messi' ]

// menyalin
const oriArray = ['Max', 'Verstappen'];
const copyArray = [...oriArray];
console.log(copyArray); // output : [ 'Max', 'Verstappen' ]