const isbn1 = "0306406152";
const isbn2 = "123456789X";
const isbn3 = "0306406153";
const isbn4 = "12345";
const isbn5 = "X123456789";

const esDigito = (caracter) => caracter >= "0" && caracter <= "9";

console.assert(esDigito('5') === true, "Error: debería reconocer un dígito.");
console.assert(esDigito('X') === false, "Error: no debería reconocer una letra.");

function valorCaracter(caracter, posicion) {
    if (caracter.toUpperCase() === 'X' && posicion === 9) {
        return 10;
    } else if (esDigito(caracter)) {
        return caracter;
    } else {
        return null;
    }
}

console.assert(valorCaracter('X', 9) === 10, "Error: X debería representar 10 en la posición 9.");
console.assert(valorCaracter('5', 4) === '5', "Error: debería retornar el dígito.");
console.assert(valorCaracter('X', 8) === null, "Error: X no debería ser válida en la posición 8.");

function esIsbn10Valido(isbn) {
    if (isbn.length !== 10) {
        return false;
    }

    let suma = 0;
    for (let i = 0; i < 10; i++) {
        
        if (valorCaracter(isbn[i], i) === null) {
            return false;
        }else{
            suma += valorCaracter(isbn[i], i) * (10 - i);
        }

    }

    return suma % 11 === 0;
}

console.assert(esIsbn10Valido(isbn1) === true, "Error: ISBN 1");
console.assert(esIsbn10Valido(isbn2) === true, "Error: ISBN 2");
console.assert(esIsbn10Valido(isbn3) === false, "Error: ISBN 3");
console.assert(esIsbn10Valido(isbn4) === false, "Error: ISBN 4");
console.assert(esIsbn10Valido(isbn5) === false, "Error: ISBN 5");

console.log(esIsbn10Valido(isbn1));