const monto = 0;
let totalPiezas = 0;

const V_100 = 100_000;
const V_50 = 50_000;
const V_20 = 20_000;
const V_10 = 10_000;
const V_5 = 5_000;
const V_2 = 2_000;
const V_1 = 1_000;

let restante = monto;

if(monto < 0){
    return console.log("El monto no puede ser menor a 0");
}
if(!Number.isInteger(monto)){
    return console.log("El monto debe ser un número entero");
}
if(!(monto % 1000)){
    return console.log("El monto debe ser multiplo de 1000");
}

const b100 = Math.floor(restante/100000);
restante %= V_100;
totalPiezas += b100;

const b50 = Math.floor(restante/50000);
restante %= V_50;
totalPiezas += b50;

const b20 = Math.floor(restante/ 20000);
restante %= V_20;
totalPiezas += b20;

const b10 = Math.floor(restante / 10000);
restante %= V_10;
totalPiezas += b10;

const b5 = Math.floor(restante/ 5000);
restante %= V_5;
totalPiezas += b5; 

const b2 = Math.floor(restante /2000);
restante %= V_2;
totalPiezas += b2 

const b1 = Math.floor(restante / 1000);
restante %= V_1;
totalPiezas += b1


console.log(`Entrada ${monto} → 100.000 x${b100}, 50.000 x${b50}, 20.000 x${b20}, 10.000 x${b10}, 5.000 x${b5}, 2.000 x${b2}, 1.000 x${b1} · Total piezas: ${totalPiezas}.`)

