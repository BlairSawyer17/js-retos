const km = 1;
const minutos = 45.5;

if(km < 0){
    return console.log("Los kilometros ingresados no pueden ser menores a 0");
}

if(minutos < 0 || !Number.isInteger(minutos)){
    return console.log("Los minutos no pueden ser menores a 0 y/o no pueden ser decimales.");
}


function kilometrosAMillas(kilometros){
    const milla = 0.6214;
    const convertirMilla = (kilometros * milla).toFixed(2);
    return `Recorrido: ${kilometros} km (${convertirMilla} mi)`;
}

function minutosAHoras(minutos){
    const minutosHora = Math.trunc(minutos / 60);
    const minutosRestantes = minutos % 60;

    return `Duración: ${minutosHora} h ${minutosRestantes} min`;
}

function velocidadPromedio(kilometros, minutos){
    const convertirHora = minutos / 60;
    if(convertirHora === 0){
        return `Velocidad: 0 km/h`;
    }
    const calcularVelocidad = (kilometros / convertirHora).toFixed(1);

    return `Velocidad: ${calcularVelocidad} km/h`
}


console.log(`${kilometrosAMillas(km)} | ${minutosAHoras(minutos)} | ${velocidadPromedio(km, minutos)}`);
