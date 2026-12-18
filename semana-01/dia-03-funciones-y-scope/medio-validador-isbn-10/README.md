# Validador ISBN-10

## 1. Descripción del reto

Desarrollar un validador de ISBN-10 mediante funciones con responsabilidades independientes.

El programa recibe un ISBN representado como un string y determina si es válido utilizando el algoritmo de comprobación ISBN-10.

Para validar el identificador, se calcula una suma ponderada de sus diez caracteres. El resultado debe ser divisible entre 11 para que el ISBN sea válido.

### Entradas

- Un string `isbn` de diez caracteres, sin guiones.
- Los primeros nueve caracteres deben ser dígitos del 0 al 9.
- El último carácter puede ser un dígito o la letra X, que representa el valor 10.

### Salidas

- `true`: cuando el ISBN cumple las condiciones de formato y validación matemática.
- `false`: cuando el ISBN tiene una longitud incorrecta, contiene caracteres inválidos o no supera la comprobación matemática.

### Restricciones

- Cada función debe tener una sola responsabilidad.
- No se deben utilizar variables globales.
- No se permiten arreglos.
- No se permiten métodos avanzados de strings. Solo se pueden utilizar `length`, índices `[i]` y `toUpperCase()`.
- Se deben utilizar funciones con retorno, parámetros y ciclos sobre strings.
- No se permite utilizar `var`.

---

## 2. Explicación de la solución

La solución está dividida en tres funciones para separar las responsabilidades y facilitar la comprensión del algoritmo.

### 2.1. Función esDigito()

Recibe un carácter y comprueba si se encuentra dentro del rango de los dígitos del 0 al 9.

Se utilizan operadores de comparación para verificar que el carácter esté entre `"0"` y `"9"`.

Retorna:
- `true`: si es un dígito.
- `false`: si no es un dígito.

### 2.2. Función valorCaracter()

Recibe dos parámetros:

- `caracter`: elemento del ISBN que se desea evaluar.
- `posicion`: índice que ocupa el carácter dentro del string.

Su responsabilidad es determinar el valor numérico que representa cada carácter.

Funcionamiento:

1. Comprueba si el carácter es una X mediante `toUpperCase()`.
2. Si es una X, verifica que se encuentre en la posición 9. Si es así, retorna 10.
3. Si no es una X, utiliza `esDigito()` para comprobar si es un número.
4. Si es un dígito, retorna su valor numérico mediante `Number()`.
5. Si no cumple ninguna condición, retorna `null` para indicar que el carácter es inválido.

### 2.3. Función esIsbn10Valido()

Es la función principal y se encarga de coordinar la validación.

Funcionamiento:

**Paso 1. Validación de longitud**

Comprueba que el ISBN tenga exactamente diez caracteres.

Si la longitud es diferente de 10, retorna `false` inmediatamente.

**Paso 2. Inicialización**

Se declara la variable `suma` con valor inicial 0. Esta acumulará los resultados de las multiplicaciones.

**Paso 3. Recorrido del ISBN**

Se utiliza un ciclo `for` para recorrer las diez posiciones del string.

En cada iteración:

- Se obtiene el valor numérico del carácter mediante `valorCaracter()`.
- Se comprueba que el valor no sea `null`. Si es inválido, retorna `false`.
- Se multiplica el valor del carácter por su peso correspondiente, calculado mediante `10 - i`.
- El resultado se acumula en `suma`.

**Paso 4. Comprobación matemática**

Finalmente, se utiliza el operador módulo (`%`) para comprobar si la suma es divisible entre 11.

Si el residuo es cero, retorna `true`. De lo contrario, retorna `false`.

La fórmula utilizada es:

`Suma = (d1 × 10) + (d2 × 9) + ... + (d10 × 1)`

Un ISBN es válido cuando:

`Suma % 11 === 0`

---

## 3. Traza de ejecución

Se utilizará como ejemplo el ISBN:

`123456789X`

El último carácter representa el valor 10.

| Posición (i) | Carácter | Valor numérico | Peso (10 - i) | Multiplicación | Acumulado |
|---|---|---:|---:|---:|---:|
| 0 | 1 | 1 | 10 | 10 | 10 |
| 1 | 2 | 2 | 9 | 18 | 28 |
| 2 | 3 | 3 | 8 | 24 | 52 |
| 3 | 4 | 4 | 7 | 28 | 80 |
| 4 | 5 | 5 | 6 | 30 | 110 |
| 5 | 6 | 6 | 5 | 30 | 140 |
| 6 | 7 | 7 | 4 | 28 | 168 |
| 7 | 8 | 8 | 3 | 24 | 192 |
| 8 | 9 | 9 | 2 | 18 | 210 |
| 9 | X | 10 | 1 | 10 | 220 |

**Resultado de la comprobación:**

`220 % 11 === 0`

Como el residuo es cero, la función retorna `true`.

---

## 4. Tabla de pruebas

Se realizaron pruebas con los ejemplos del enunciado y dos casos adicionales para comprobar el comportamiento de la función.

| ISBN de entrada | Descripción | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| `"0306406152"` | ISBN válido | `true` | `true` |
| `"123456789X"` | ISBN válido con X al final | `true` | `true` |
| `"0306406153"` | ISBN con suma incorrecta | `false` | `false` |
| `"12345"` | Longitud inferior a 10 | `false` | `false` |
| `"X123456789"` | X en una posición incorrecta | `false` | `false` |
| `"123456789x"` | ISBN válido con x minúscula | `true` | `true` |
| `"123456789A"` | Carácter no permitido | `false` | `false` |

Los resultados obtenidos coinciden con los esperados en todas las pruebas.

---

## 5. Análisis de complejidad

Para analizar la complejidad se considera `n` como la longitud del ISBN.

### Complejidad temporal: O(n)

La función principal realiza un recorrido del string mediante un ciclo `for`.

En cada iteración se ejecutan operaciones de comparación, acceso a una posición, multiplicación y suma. Estas operaciones tienen un costo constante.

Por lo tanto, el tiempo de ejecución crece proporcionalmente con la cantidad de caracteres del ISBN.

- `esDigito()`: O(1), realiza comparaciones constantes.
- `valorCaracter()`: O(1), evalúa un único carácter.
- `esIsbn10Valido()`: O(n), recorre el ISBN una sola vez.

La complejidad temporal total es O(n).

Como el ISBN-10 siempre debe tener exactamente diez caracteres, el número máximo de iteraciones es constante. Por eso, para este problema específico, el tiempo de ejecución también puede expresarse como O(1).

### Complejidad espacial: O(1)

El algoritmo utiliza una cantidad constante de memoria adicional.

Las variables utilizadas son:

- `suma`: almacena el acumulado.
- `i`: controla las iteraciones.
- `valor`: almacena temporalmente el valor numérico del carácter.

No se crean arreglos, estructuras adicionales ni copias del ISBN.

Por lo tanto, la complejidad espacial es O(1).

---

## 6. Conclusión

Este reto permitió practicar la creación de funciones con parámetros y valores de retorno, la separación de responsabilidades y el recorrido de strings mediante ciclos.

También se aplicaron operadores aritméticos, comparaciones, el operador módulo y validaciones para controlar casos borde.

La solución permite comprobar tanto el formato del ISBN-10 como su validez matemática, manteniendo una estructura modular y sin utilizar variables globales ni arreglos.