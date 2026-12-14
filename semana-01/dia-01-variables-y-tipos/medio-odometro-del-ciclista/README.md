# Medio: Odometro del ciclista

## Formulas de las funciones

km y min son variables predifinidas globalmente.

### Kilometros a millas

    Definir millas, calcularMillas como Reales

    millas <- 0.6214

    calcularMillas <- km x millas

    Imprimir "Recorrido: " + km + " (" + calcularMillas + " mi)"

### Minutos a horas  

    Definir calcularHora como Real
    Definir minutosRestantes como Entero 

    calcularHora <- Trunc(min / 60)
    minutosRestantes <- min MOD 60

    Imprimir "Duración: " + calcularHora + " h " + minutosRestantes + " min"

### Velocidad promedio

    Definir calcularVelocidad, convertirHora como Real

    convertirHora <- min / 60

    calcularVelocidad <- redon(km/convertirHora) / 10

    Imprimir "Velocidad: " + calcularVelocidad + " km/h"