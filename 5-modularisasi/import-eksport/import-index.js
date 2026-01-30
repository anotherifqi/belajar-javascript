// default impor
// default import memungkinkan untuk nama function/method/variable tidak sesuai aslinya
// pada file another (asli) namanya hello

import world from './eksport-(default,named).js';

world(); // output : hello, world!

// named import
// named impor digunakan jika suatu modul memiliki banyak function/method/variable

import { namedImport, name } from './eksport-(default,named).js';

namedImport();      // output : ini named import
console.log(name);  // output : rifqi

// import *
// digunakan jika ingin me-import semua function/method/variable yang diekspor dari sebuah modul
import * as all from './eksport-all.js';

console.log(all.name);  // output : rifqi
console.log(all.age);   // output : 19
console.log(all.major); // output : informatika

// kita juga bisa meinisiasikan nama yang berbeda jika terdapat function/method/variabel yang sama di 2 file yang berbeda
import { myFunction as userFunction } from './eksport-user.js';
import { myFunction as customerFunction } from './eksport-customer.js';

userFunction();     // output : ini function user
customerFunction(); // output : ini function customer