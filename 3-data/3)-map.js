// map adalah tipe data yang mirip dengan object (key-value)
// map dapat menggunakan tipe data apapun untuk key
const myMap = new Map([
    ['1', 'a string'],
    [1, 'a number'],
    [true, 'a boolean']
])

console.log(myMap); // output : Map(3) { '1' => 'a string', 1 => 'a number', true => 'a boolean' }

// menyimpan nilai di map (set)
const capital = new Map();
capital.set('Indonesia', 'Jakarta');

console.log(capital); // output : Map(1) { 'Indonesia' => 'Jakarta' }

// mengakses nilai di map (get)
const INA = capital.get('Indonesia');

console.log(INA); // output : Jakarta

// menghapus nilai di map (delete)
capital.set('Malaysia', 'Kuala Lumpur');
capital.delete('Indonesia');

console.log(capital); // Map(1) { 'Malaysia' => 'Kuala Lumpur' }