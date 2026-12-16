# Medio: Descomposición de billetes

Algoritmo para descomponer un monto de dinero en diferentes denominaciones de billetes, utilizando la menor cantidad posible de piezas. Se toma en cuenta que las denominaciones disponibles son de 100.000, 50.000, 20.000, 10.000, 5.000, 2.000 y 1.000.

## Entradas

- `monto`: cantidad de dinero que se desea descomponer.

## Salidas

El programa muestra:

- La cantidad de billetes necesarios de cada denominación.
- El total de piezas utilizadas para completar el monto.

## Restricciones

- El monto debe ser un número entero.
- El monto no puede ser menor a 0.
- El monto debe ser múltiplo de 1.000 para poder descomponerse completamente utilizando las denominaciones disponibles.

## Solución explicada paso a paso

1. Se define la variable `monto`, que contiene la cantidad de dinero que se desea descomponer.

2. Se inicializa la variable `totalPiezas` en 0, que permitirá contar la cantidad total de billetes utilizados.

3. Se definen las constantes con los valores de las denominaciones disponibles: 100.000, 50.000, 20.000, 10.000, 5.000, 2.000 y 1.000.

4. Se crea la variable `restante`, que inicialmente contiene el monto completo. Esta variable irá disminuyendo a medida que se utilicen los billetes.

5. Se comienza con la denominación más grande (100.000). Se divide el monto restante entre 100.000 y se utiliza `Math.floor()` para obtener la cantidad de billetes completos que se necesitan.

6. Se utiliza el operador `%` para obtener el dinero que sobra después de utilizar esa denominación.

7. Se repite el mismo procedimiento con las demás denominaciones, desde 50.000 hasta 1.000.

8. Cada vez que se calcula la cantidad de billetes de una denominación, se suma ese valor a `totalPiezas`.

9. Finalmente, se muestra la cantidad de billetes utilizados de cada denominación y el total de piezas necesarias.

### Traza de ejemplo

Tomando como ejemplo:

- monto = 187.000

Se comienza con 187.000 y se van utilizando las denominaciones disponibles, empezando por la más grande.

**Paso 1. Billetes de 100.000**

187.000 / 100.000 = 1 billete.

187.000 MOD 100.000 = 87.000 restantes.

**Paso 2. Billetes de 50.000**

87.000 / 50.000 = 1 billete.

87.000 MOD 50.000 = 37.000 restantes.

**Paso 3. Billetes de 20.000**

37.000 / 20.000 = 1 billete.

37.000 MOD 20.000 = 17.000 restantes.

**Paso 4. Billetes de 10.000**

17.000 / 10.000 = 1 billete.

17.000 MOD 10.000 = 7.000 restantes.

**Paso 5. Billetes de 5.000**

7.000 / 5.000 = 1 billete.

7.000 MOD 5.000 = 2.000 restantes.

**Paso 6. Billetes de 2.000**

2.000 / 2.000 = 1 billete.

2.000 MOD 2.000 = 0 restantes.

**Paso 7. Billetes de 1.000**

0 / 1.000 = 0 billetes.

No queda dinero pendiente por descomponer.

**Resultado final:**

100.000 x1, 50.000 x1, 20.000 x1, 10.000 x1, 5.000 x1, 2.000 x1, 1.000 x0.

Total piezas: 6.

### Traza en tabla del ejemplo 187.000

| Denominación | Monto restante inicial | Cantidad de billetes | Monto restante final |
| --- | --- | --- | --- |
| 100.000 | 187.000 | 1 | 87.000 |
| 50.000 | 87.000 | 1 | 37.000 |
| 20.000 | 37.000 | 1 | 17.000 |
| 10.000 | 17.000 | 1 | 7.000 |
| 5.000 | 7.000 | 1 | 2.000 |
| 2.000 | 2.000 | 1 | 0 |
| 1.000 | 0 | 0 | 0 |

Total de piezas utilizadas: 6.

## Tabla de pruebas

| Monto | 100.000 | 50.000 | 20.000 | 10.000 | 5.000 | 2.000 | 1.000 | Total piezas | Resultado esperado | Resultado obtenido |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 187.000 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 6 | 6 piezas | 6 piezas |
| 250.000 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 3 | 3 piezas | 3 piezas |
| 186.000 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 6 | 6 piezas | 6 piezas |
| 8.000 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 3 | 3 piezas | 3 piezas |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Mensaje error personalizado |
| -1000 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Mensaje error personalizado |

## Complejidad temporal y espacial

### Complejidad temporal: O(1)

El programa realiza una cantidad fija de operaciones, ya que trabaja con las siete denominaciones disponibles.

No utiliza ciclos ni repite instrucciones dependiendo del monto ingresado. Por esta razón, el tiempo de ejecución se mantiene constante, sin importar si el monto es grande o pequeño.

### Complejidad espacial: O(1)

El programa utiliza una cantidad fija de variables para almacenar el monto, el dinero restante, la cantidad de billetes de cada denominación y el total de piezas.

No crea listas, arreglos ni estructuras que aumenten su tamaño dependiendo del monto ingresado.

Por esta razón, el espacio utilizado en memoria también se mantiene constante.
