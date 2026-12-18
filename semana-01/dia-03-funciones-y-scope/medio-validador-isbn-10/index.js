const isbn1 = "0306406152";
const isbn2 = "123456789X";
const isbn3 = "0306406153";
const isbn4 = "12345";
const isbn5 = "X123456789";

const esDigito = (caracter) => caracter >= "0" && caracter <= "9";

function valorCaracter(caracter, posicion) {
    if (caracter.toUpperCase() === 'X' && posicion === 9) {
        return 10;
    } else if (esDigito(caracter)) {
        return caracter;
    } else {
        return null;
    }
}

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



console.log(esIsbn10Valido(isbn1));
console.assert(esIsbn10Valido(isbn1), "Error: ISBN inválido");
console.assert(esIsbn10Valido(isbn2), "Error: ISBN inválido");
console.assert(esIsbn10Valido(isbn3), "Error: ISBN inválido");
console.assert(esIsbn10Valido(isbn4), "Error: ISBN inválido");
console.assert(esIsbn10Valido(isbn5), "Error: ISBN inválido");