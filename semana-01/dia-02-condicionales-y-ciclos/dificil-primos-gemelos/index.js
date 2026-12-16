const N = 1;
let operaciones = 0, primosGemelos = "", primoAnterior, contarParejas = 0;

if (!Number.isInteger(N) || N <= 1) {
    return console.log("Entrada inválida: El número ingresado debe ser un entero mayor o igual a 2.");
}

for (let p = 2; p <= N; p++) {
    if (p % 2 === 0 && p !== 2) continue; 

    let esPrimo = true;

    for (let d = 2; d * d <= p; d++) {
        operaciones++
        if (p % d === 0) {
             esPrimo = false; 
             break; 
            }
    }
    if (primoAnterior === undefined && esPrimo){
        primoAnterior = p;
    } else if(esPrimo){
        if(p - primoAnterior === 2){
            primosGemelos += `(${primoAnterior}, ${p}) `;
            contarParejas++;
        }
        primoAnterior = p;
    }
}

console.log(`${primosGemelos} · Parejas: ${contarParejas}`);
