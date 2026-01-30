// object composition adalah solusi untuk inheritance yang kompleks
// pendekatan yang digunakan adalah kemampuan bukan peran

// WITHOUT OBJECT COMPOSITION

class oldCharacter {
    constructor(name, health, position) {
        this.name = name;
        this.health = health;
        this.position = position;
    }

    canMove() {
        console.log(`${this.name} moves to ${this.position}!`);
    }
}


class oldMonster extends oldCharacter {
    canAttack() {
        console.log(`${this.name} attacks with a weapon!`);
    }
}

class oldGuardian extends oldCharacter {
    canDefend() {
        console.log(`${this.name} defends with a shield!`);
    }
}

class oldWizard extends oldCharacter {
    canCastSpell() {
        console.log(`${this.name} casts a magic spell!`);
    }
}

class oldWarrior extends oldCharacter {
    canAttack() {
        console.log(`${this.name} attacks with a weapon!`);
    }

    canDefend() {
        console.log(`${this.name} defends with a shield}!`);
    }
}

// kode tersebut distrukturkan dengan penekatan peran
// kode tersebut kurang efektif karena terdapat duplikasi canAttack() dan canDefend()
// object conposition mengubah strukturnya menjadi berdasarkan kemampuan

// OBJECT COMPOSITION

class Character {
    constructor(name, health, position) {
        this.name = name;
        this.health = health;
        this.position = position;
    }

    canMove() {
        console.log(`${this.name} moves to another position!`);
    }
}

function canAttack(character) {
    return {
        attack: () => {
            console.log(`${character.name} attacks with weapons!`);
        }
    };
}

function canDefend(character) {
    return {
        defend: () => {
            console.log(`${character.name} defends with shield!`);
        }
    };
}

function canCastSpell(character) {
    return {
        castSpell: () => {
            console.log(`${character.name} casts a spell!`);
        }
    };
}

// Object.assign()
// untuk mengomposisikan kemampuan kedalam object dengan menggunakan Object.assign()

function createMonster(name) {
    const character = new Character(name, 100, 0);
    return Object.assign(character, canAttack(character));
}

function createGuardian(name) {
    const character = new Character(name, 100, 0);
    return Object.assign(character, canDefend(character));
}

function createWizard(name) {
    const character = new Character(name, 100, 0);
    return Object.assign(character, canCastSpell(character));
}

function createWarrior(name) {
    const character = new Character(name, 100, 0);
    return Object.assign(character, canAttack(character), canDefend(character));
}

console.log('---- MONSTER ----');
const monster = createMonster('Monster');
monster.canMove();
monster.attack();

console.log('---- GUARDIAN ---');
const guardian = createGuardian('Guardian');
guardian.canMove();
guardian.defend();

console.log('---- WIZARD -----');
const wizard = createWizard('Wizard');
wizard.canMove();
wizard.castSpell();

console.log('---- WARRIOR ----');
const warrior = createWarrior('Warrior');
warrior.canMove();
warrior.attack();
warrior.defend();