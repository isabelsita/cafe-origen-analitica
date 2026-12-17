## MiniReto 1 - Primer tueste: los datos

| Problema | Decisión |
|---|---|
| La venta 2 tiene cantidad 0 | No tenerla en cuenta para calcular las ventas |
| Algunas ciudades tienen espacios y están escritas de diferentes formas | Quitar los espacios y organizar los nombres para poder compararlos |
| El cliente C05 aparece en dos ventas | Es válido porque un cliente puede comprar varias veces |
| No sabemos qué significa cada propiedad | Crear un diccionario de datos para explicar cada una |

## MiniReto 2 - Los números del día con ciclos

En este reto trabajamos con las 12 ventas que teníamos en datos.js y creamos 6 funciones para analizar la información utilizando ciclos y condicionales

### Funciones realizadas

| Función | ¿Qué hace? |
|---|---|
| valorVenta | Multiplica la cantidad por el precio de cada venta |
| totalVendido | Suma el dinero de todas las ventas |
| totalUnidades | Cuenta cuántas unidades se vendieron |
| ventaMayor | Busca la venta que generó más dinero |
| ticketPromedio | Calcula el promedio sin contar las ventas con cantidad 0 |
| ventasPorCiudad | Calcula el total vendido en una ciudad sin importar los espacios o mayúsculas |

### Resultados obtenidos

| Indicador | Resultado |
|---|---|
| Total vendido | $985.000 |
| Total de unidades | 23 |
| Venta mayor | Venta 10 del cliente C07 por $240.000 |
| Ticket promedio | $89.545,45 |
| Ventas en Medellín | $356.000 |

### Pruebas realizadas

Probamos las funciones con el arreglo completo de 12 ventas, con una sola venta y con un arreglo vacío

| Prueba | Resultado |
|---|---|
| Arreglo completo | Las funciones mostraron los resultados esperados |
| Una sola venta | Se calcularon los datos de esa venta correctamente |
| Arreglo vacío | Las funciones devolvieron 0 y ventaMayor devolvió null |

### Problemas y decisiones

| Problema | Decisión |
|---|---|
| Algunas ventas tienen cantidad 0 | No contarlas para calcular el ticket promedio |
| Las ciudades están escritas de diferentes formas | Utilizar trim y toLowerCase para poder compararlas |
| No sabíamos cómo encontrar la venta mayor | Tomar la primera venta como referencia y compararla con las demás usando un ciclo |
| El arreglo podía estar vacío | Agregar condiciones para evitar errores al hacer los cálculos |

### Conclusión

En este reto aprendí a recorrer arreglos con ciclos for...of y a utilizar acumuladores para sumar valores, también aprendí a combinar funciones y condicionales para obtener información de las ventas sin tener que revisar cada dato manualmente

## MiniReto 3 - Del ciclo al metodo 

**Problema:** al utilizar reduce para calcular el promedio aparecía NaN

**Hipótesis:** el error ocurre porque no se indicó un valor inicial y reduce toma el primer objeto como acumulador

**Prueba:** utilizamos console.log para mostrar el acumulador y encontramos que se estaba convirtiendo en un texto que comenzaba con [object Object]

**Solución:** agregar 0 como valor inicial para que reduce pueda sumar los valores correctamente
### Funciones con métodos de arreglo

En esta parte reemplazamos algunos ciclos por métodos de arreglo para comparar las dos formas de resolver los mismos problemas.

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| totalVendidoM | Recorro todas las ventas | No filtro | Calculo el valor de cada venta | Acumulo el valor total vendido | No agrupo |
| totalUnidadesM | Recorro todas las ventas | No filtro | No necesito transformar | Acumulo la cantidad de unidades | No agrupo |
| ventasPorCiudadM | Recorro las ventas | Filtro las ventas de la ciudad indicada | Normalizo el nombre de la ciudad | Acumulo el valor de las ventas filtradas | Agrupo por la ciudad consultada |
| totalPorCiudad | Recorro todas las ventas | No filtro | Normalizo el nombre de la ciudad | Acumulo el valor vendido | Agrupo usando un objeto como diccionario |
| unidadesPorProducto | Recorro todas las ventas | No filtro | Tomo el nombre del producto | Acumulo las unidades | Agrupo usando un objeto como diccionario |
| topProductosPorValor | Recorro todas las ventas | No filtro | Transformo el objeto en entradas y ordeno los productos | Acumulo el valor generado por cada producto | Agrupo por producto y después ordeno |

### Decisiones técnicas

Para `ventasPorCiudadM` utilizamos `filter` para quedarnos solamente con las ventas de la ciudad y `reduce` para sumar su valor.

Para `totalPorCiudad` utilizamos un objeto como diccionario para guardar el total de cada ciudad. También utilizamos `Object.entries` y `map` para transformar el resultado en un arreglo.

Para `unidadesPorProducto` utilizamos `reduce` con un objeto como valor inicial para agrupar los productos y sumar sus unidades.

Para `topProductosPorValor` primero agrupamos las ventas por producto, después utilizamos `Object.entries` para obtener un arreglo, `...` para copiarlo antes de ordenar, `sort` con una función de comparación para ordenar de mayor a menor y finalmente `slice` para obtener solamente los primeros `k` productos.

### Verificación

Se compararon las funciones realizadas con ciclos y sus versiones con métodos de arreglo utilizando los mismos datos.

Los resultados fueron:

- Total vendido: **OK**
- Total de unidades: **OK**
- Ventas por ciudad: **OK**

También se probaron las funciones de agrupación y el top de productos.

El resultado del top 3 fue:

1. Prensa francesa — $285.000
2. Origen Huila 500 g — $252.000
3. Origen Antioquia 500 g — $220.000

### Conclusión

En este reto aprendí a utilizar métodos de arreglo como `reduce`, `filter`, `map` y `sort` para analizar los datos de las ventas. También aprendí a utilizar objetos como diccionarios para agrupar información y a copiar arreglos con el operador `...` antes de ordenarlos para no modificar el arreglo original.
