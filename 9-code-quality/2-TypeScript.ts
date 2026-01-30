// typescript adalah superset dari javascript
// typescript merupakan inovasi untuk membuat javascript menjadi bahasa yang sticter (lebih ketat/ kaku)
// typescript memiliki type checker

const myName: string = 'rifqi';

function say(name: string = 'world') {
    console.log(`hello ${name}, my name is ${myName}`);
}

say();