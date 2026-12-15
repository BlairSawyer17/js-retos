# Medio: Odometro del ciclista

Algoritmo para calcular la distancia recorrida en millas, horas y minutos y velocidad promedio partiendo de los kilometros y minutos dados. Se toma en cuenta que los kilometros y minutos no pueden ser menores a 0 y minutos no puede ser decimal.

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

## Explicación paso a paso

1. 

## Tabla de pruebas

| Km | min | km a mill | min a h | velocidad promedio | ¿Esperado?|
| --- | --- | --- | --- | --- | --- |
| 42.5 | 125 | 26.41 | 2 h 5 m | 20.4 | OK |
| 10 | 60 | 6.21 | 1 h 0 min | 10 | OK |
| 0 | 45 | 0 | 0h 45 min | 0 | OK |
| 1 | 5.4 | Error | Error | Error | OK |
