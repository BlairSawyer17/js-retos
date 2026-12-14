const km = 0;
const minutos = 45;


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
