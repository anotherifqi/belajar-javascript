// polymorphism pengambilan property dan method oleh SuperClass secara leih specifik
// juga bisa menambahkan/mengubah property atau method pada SubClass (override constructor)
// polymorphism berkaitan erat dengan inherintance (pewarisan)

// super()
// method super() adalah proses untuk memilih property apa saja yang ingin diwariskan

class SmartPhones {
    constructor(color, brand, model) {
        this.color = color;
        this.brand = brand;
        this.model = model;
    }

    charging() {
        console.log(`charging ${this.model}`);
    }
}

class Android extends SmartPhones {
    constructor(color, brand, model, device) {
        super(color, brand, model);
        this.device = device;
    }

    charging() {
        super.charging();
        console.log(`charging ${this.model} with fast charging`);
    }

    splitScreen() {
        console.log('android have split screen');
    }
}

const myPhone = new Android('white', 'Samsung', 'Galaxy S25 Ultra', 'Smart TV');

myPhone.charging();
/*
    output :
    charging Galaxy S25 Ultra
    charging Galaxy S25 Ultra with fast charging
*/