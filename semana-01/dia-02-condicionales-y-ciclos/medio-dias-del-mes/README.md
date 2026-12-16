# Medio: Días del mes

Algoritmo para determinar la cantidad de días que tiene un mes dependiendo del año ingresado. Se tiene en cuenta que algunos meses tienen 30 días, otros 31 y febrero puede tener 28 o 29 días dependiendo de si el año es bisiesto.

## Entradas

- `mes`: número del mes que se desea consultar (del 1 al 12).
- `anio`: año que se desea consultar.

## Salidas

El programa muestra:

- La cantidad de días que tiene el mes ingresado.
- Un mensaje de error si alguna de las entradas no cumple con las condiciones establecidas.

## Restricciones

- El mes debe ser un número.
- El año debe ser un número.
- El mes debe ser un número entero entre 1 y 12.
- El año debe ser un número entero.
- El año no puede ser menor a 0.

## Solución explicada paso a paso

1. Se definen las variables `anio` y `mes`, que contienen los datos ingresados. También se declara `diasMes` para almacenar la cantidad de días del mes.

2. Se valida que el mes sea un número utilizando `Number.isNaN()`. Si no es un número, se muestra un mensaje de error y termina el programa.

3. Se valida que el año también sea un número. Si no cumple esta condición, se muestra un mensaje de error y termina el programa.

4. Se comprueba que el mes esté dentro del rango de 1 a 12. Si está fuera de este rango, se muestra un mensaje de error.

5. Se verifica que tanto el mes como el año sean números enteros utilizando `Number.isInteger()`.

6. Se valida que el año no sea menor a 0.

7. Se crea la función `diasDelMes`, que recibe el mes y el año como parámetros.

8. Dentro de la función se determina si el año es bisiesto utilizando las condiciones de divisibilidad entre 4, 100 y 400:
   - Si el año es divisible entre 4, pero no entre 100, es bisiesto.
   - Si el año es divisible entre 400, también es bisiesto.

9. Se utiliza `switch` para identificar el mes ingresado:
   - Si corresponde a enero, marzo, mayo, julio, agosto, octubre o diciembre, devuelve 31.
   - Si corresponde a abril, junio, septiembre o noviembre, devuelve 30.
   - Si corresponde a febrero, devuelve 29 si el año es bisiesto o 28 si no lo es.

10. Finalmente, se llama a la función `diasDelMes` y se muestra el resultado en consola.

### Traza de ejemplo

Tomando como ejemplo:

- mes = 2
- anio = 2024

**Paso 1. Validaciones**

- El mes es un número.
- El año es un número.
- El mes está entre 1 y 12.
- El mes y el año son números enteros.
- El año no es menor a 0.

Todas las condiciones se cumplen.

**Paso 2. Determinar si el año es bisiesto**

2024 MOD 4 = 0.

2024 MOD 100 = 24.

Como es divisible entre 4, pero no entre 100, el año es bisiesto.

**Paso 3. Identificar el mes**

El mes ingresado es 2, que corresponde a febrero.

**Paso 4. Determinar la cantidad de días**

Como febrero pertenece a un año bisiesto, tiene 29 días.

**Resultado final:**

Entrada mes = 2, año = 2024 -> 29

## Tabla de pruebas

| Mes | Año | Resultado esperado | Resultado obtenido |
| --- | --- | --- | --- |
| 2 | 2024 | 29 días (bisiesto) | 29 días |
| 2 | 1900 | 28 días (divisible entre 100, pero no entre 400) | 28 días |
| 2 | 2000 | 29 días (divisible entre 400) | 29 días |
| 11 | 2026 | 30 días | 30 días |
| 13 | 2026 | Entrada inválida: el mes debe estar entre 1 y 12 | Entrada inválida: el mes debe estar entre 1 y 12 |
| "abc" | 2026 | Entrada inválida: el mes debe ser un número | Entrada inválida: el mes debe ser un número |
| 1 | 2026 | 31 días | 31 días |
| 6 | 2024 | 30 días | 30 días |



## Complejidad temporal y espacial

### Complejidad temporal: O(1)

El programa realiza una cantidad fija de operaciones para validar las entradas, determinar si el año es bisiesto e identificar el mes.

No utiliza ciclos ni repite instrucciones dependiendo del año o del mes ingresado. Por esta razón, el tiempo de ejecución se mantiene constante.

### Complejidad espacial: O(1)

El programa utiliza una cantidad fija de variables para almacenar el mes, el año y los resultados de las operaciones.

No crea listas, arreglos ni estructuras que aumenten su tamaño dependiendo de los datos ingresados.

Por esta razón, el espacio utilizado en memoria también se mantiene constante.
