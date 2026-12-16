const anio = Number("2026");
const mes = Number("abc");
let diasMes;

if(Number.isNaN(mes)){
    return console.log("Entrada inválida: El mes debe ser un número");
} 
if(Number.isNaN(anio)){
    return console.log("Entrada inválida: El año debe ser un número");
}

if(mes < 1 || mes > 12){
    return console.log("Entrada inválida: El mes debe ser un número entero entre 1 y 12");
}
if(!Number.isInteger(mes) || !Number.isInteger(anio)){
    return console.log("Entrada inválida: El mes y el año deben ser números enteros");
}

if(anio < 0){
    return console.log("Entrada inválida: El año debe ser un número entero positivo");
}

function diasDelMes(mes, anio) {
  const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
  switch (mes) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
      return 31;
    case 4: case 6: case 9: case 11:
      return 30;
    case 2:
      return esBisiesto ? 29 : 28;
    default:
      return null;
  }
}

console.log(`Entrada mes = ${mes}, año = ${anio} -> ${diasDelMes(mes, anio)}`);