# Medio: Odometro del ciclista

Algoritmo para calcular la distancia recorrida en millas, horas y minutos y velocidad promedio partiendo de los kilometros y minutos dados. Se toma en cuenta que los kilometros y minutos no pueden ser menores a 0 y minutos no puede ser decimal.

## Entradas
km: kilómetros recorridos (puede tener decimales).
minutos: tiempo que tomó el recorrido en minutos (debe ser un número entero).

## Salidas

El programa muestra tres resultados:

- La distancia recorrida convertida de kilómetros a millas.
- La duración del recorrido expresada en horas y minutos.
- La velocidad promedio del recorrido en km/h.

## Restricciones

- Los kilómetros no pueden ser menores a 0.
- Los minutos no pueden ser menores a 0.
- Los minutos no pueden ser decimales.

Si alguna entrada no cumple con las restricciones, se muestra un mensaje de error.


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

1. Se definen las variables km y minutos, que contienen los datos del recorrido.
2. Se valida que los kilómetros no sean menores a 0. Si no cumplen esta condición, se muestra un mensaje de error y termina el programa.
3. Se valida que los minutos no sean menores a 0 y que sean un número entero. Si no cumplen alguna de estas condiciones, se muestra un mensaje de error y termina el programa.
4. Se crea la función kilometrosAMillas, que recibe los kilómetros y los multiplica por 0.6214 para convertirlos a millas. El resultado se muestra con dos decimales.
5. Se crea la función minutosAHoras, que divide los minutos entre 60 para obtener las horas completas. Después, utiliza el residuo de la división para obtener los minutos restantes.
6. Se crea la función velocidadPromedio, que convierte los minutos a horas y divide los kilómetros entre el tiempo obtenido. El resultado se muestra con un decimal. También se verifica que el tiempo no sea 0 para evitar una división entre cero.
7. Finalmente, se llaman las tres funciones y se muestran sus resultados en una sola línea.

## Traza de ejemplo

Tomando como ejemplo:

- km = 42.5
- minutos = 125

### Paso 1. Validaciones

- 42.5 no es menor a 0, por lo tanto, cumple.
- 125 no es menor a 0 y es un número entero, por lo tanto, cumple.

### Paso 2. Convertir kilómetros a millas

42.5 x 0.6214 = 26.4095

Resultado: 26.41 millas.

### Paso 3. Convertir minutos a horas

125 / 60 = 2 horas completas.

125 MOD 60 = 5 minutos restantes.

Resultado: 2 h 5 min.

### Paso 4. Calcular velocidad promedio

125 / 60 = 2.0833 horas.

42.5 / 2.0833 = 20.4 km/h.

### Resultado final

    Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h

## Tabla de pruebas

| Km | min | km a mill | min a h | velocidad promedio | ¿Esperado?|
| --- | --- | --- | --- | --- | --- |
| 42.5 | 125 | 26.41 | 2 h 5 m | 20.4 | OK |
| 10 | 60 | 6.21 | 1 h 0 min | 10 | OK |
| 0 | 45 | 0 | 0h 45 min | 0 | OK |
| 1 | 5.4 | Error | Error | Error | Mensaje error |
| -5 | 30 | Error | Error | Error | Mensaje error |
| 15 | 0 | 9.32 | 0 h 0 min | 0.0 | ok |

## Complejidad temporal y espacial

### Complejidad temporal: O(1)

El programa tiene una cantidad fija de operaciones. Realiza las validaciones, conversiones y cálculos sin utilizar ciclos ni repetir instrucciones dependiendo de los datos ingresados.

Por esta razón, el tiempo que tarda en ejecutarse se mantiene constante, sin importar los valores de kilómetros y minutos.

### Complejidad espacial: O(1)

El programa utiliza una cantidad fija de variables para guardar los kilómetros, minutos y resultados de las operaciones.

No crea listas, arreglos ni estructuras que aumenten su tamaño dependiendo de los datos ingresados.

Por esta razón, el espacio utilizado en memoria también se mantiene constante.