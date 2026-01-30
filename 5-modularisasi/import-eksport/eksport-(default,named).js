// default eksport
export default function hello() {
    console.log('hello, world!');
}

// named eksport
function namedImport() {
    console.log('ini named import');
}
const name = 'rifqi';

export { namedImport, name };