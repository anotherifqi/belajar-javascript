// encapsulation adalah proses untuk membuat properti dan method tidak bisa diubah
// secara default, property dalam instance class bersifat mutable (bisa diubah)

class CoffeMachine {
    constructor(waterAmount) {
        this.waterAmount = waterAmount;
        this.temperature = 90;
    }

    makeCoffe() {
        console.log(`suhu kopi ${this.temperature}`);
    }
}

const coffe = new CoffeMachine(100);
coffe.temperature = 60;

coffe.makeCoffe(); // output : suhu kopi 60

// untuk mencegah akses pengubahan data properti dan method yaitu dengan getter dan setter
// get adalah cara untuk mendapatkan nilai dari property private
// set adalah method untuk menetapkan nilai properti private
console.log('---- ENCAPSULATION ----')

class stillCoffeMachine {
    #stillTemperature;

    constructor(stillWaterAmount){
        this.stillWaterAmount = stillWaterAmount;
        this.#stillTemperature = this.#stillDefaultTemperature();
    }

    set stillTemperature(stillTemperature) {
        console.log('anda tidak boleh mengubah temperature');
    }

    get stillTemperature() {
        return this.#stillTemperature;
    }

    #stillDefaultTemperature() {
        return 90;
    }
    stillMakeCoffe() {
        console.log(`suhu kopi ${this.#stillTemperature}`);
    }
}

const stillCoffe = new stillCoffeMachine(100);
stillCoffe.stillTemperature = 60; // output : anda tidak boleh mengubah temperature

stillCoffe.stillMakeCoffe(); // output : suhu kopi 90