const monto = 187000;
let totalPiezas = 0;

let restante = monto;

const b100 = Math.floor(restante/100000);
restante %= 100000;
totalPiezas += b100;

const b50 = Math.floor(restante/50000);
restante %= 50000;
totalPiezas += b50;

const b20 = Math.floor(restante/ 20000);
restante %= 20000;
totalPiezas += b20;

const b10 = Math.floor(restante / 10000);
restante %= 10000;
totalPiezas += b10;

const b5 = Math.floor(restante/ 5000);
restante %= 5000;
totalPiezas += b5; 

const b2 = Math.floor(restante /2000);
totalPiezas += b2 

const b1 = Math.floor(restante / 1000);
totalPiezas += b1


console.log(`Entrada ${monto} → 100.000 x${b100}, 50.000 x${b50}, 20.000 x${b20}, 10.000 x${b10}, 5.000 x${b5}, 2.000 x${b2}, 1.000 x${b1} · Total piezas: ${totalPiezas}.`)

