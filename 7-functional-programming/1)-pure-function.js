// pure function (fungsi sejati)
// adalah function yang tidak berubah ketika parameternya sama
// pure function tidak mengubah variabel global

let value = 0;

function add(addingValue) {
    value += addingValue;
    return value;
}
const result1 = add(1); // value = 1
const result2 = add(1); // value = 2
const result3 = add(1); // value = 3

// function tersebut adalah impure function
// nilai yang dihasilkan berbeda ketika argumennya bernilai sama

// CONTOH-CONTOH
// IMPURE FUNCTION

// mengubah nilai variabel global
let count = 0;
function increment() {
    count++;
}

// mengakses waktu sistem
function getCureentTime() {
    return new Date().toLocaleDateString();
}

// mengubah status objek yang diterima sebagai parameter
function updateUser(user) {
    user.name = "Updated name";
}

// menulis ke berkas
const fs = require('fs');

function writeToFile(data) {
    fs.writeFileSync('data.txt', data);
}


// PURE FUNCTION

// menghitung total harga pesanan tanpa mengubah input
function calculateTotalPrice(orderitems) {
    return orderitems.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
}

// memfilter dan memerakan data tanpa mengubah array asli
function getActivateUsername(users) {
    return users
        .filter(user => user.isActive)
        .map(user => user.username);
}

// membuat objek baru berdasarkan input tanpa mengubah input asli
function createUserProfile(user, address) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        address: {
            street: address.street,
            city: address.city,
            country: address.country
        }
    };
}

// menggabungkan 2 objek tanpa mengubah objek asli
function mergeSettings(defaultSettings, userSettings) {
    return {
        ...defaultSettings,
        ...userSettings
    };
}
