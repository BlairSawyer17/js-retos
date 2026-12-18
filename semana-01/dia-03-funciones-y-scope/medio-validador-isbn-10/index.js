const isbn = "X123456789";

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

console.log(esIsbn10Valido(isbn))