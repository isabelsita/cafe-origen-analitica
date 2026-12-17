const ventas = require("./datos");

const {
    totalVendido,
    totalVendidoM,
    totalUnidades,
    totalUnidadesM,
     ventasPorCiudad,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require("./analitica");

const promedio = ventas.reduce((s, v) =>
    s + v.cantidad * v.precio
) / ventas.length;

console.log("Promedio del robot:", promedio);

const promedioCorregido = ventas.reduce((s, v) =>
    s + v.cantidad * v.precio, 0
) / ventas.length;

console.log("Promedio corregido:", promedioCorregido);

console.log("Con ciclo: ", totalVendido(ventas));
console.log("Con metodos: ", totalVendidoM(ventas));
console.log("Son iguales?", totalVendido(ventas) === totalVendidoM(ventas));

console.log("Unidades con ciclo:", totalUnidades(ventas));
console.log("Unidades con método:", totalUnidadesM(ventas));
console.log("Son iguales?", totalUnidades(ventas) === totalUnidadesM(ventas));

console.log(
    "Ventas por ciudad:",
    ventasPorCiudad(ventas, "Medellín") ===
    ventasPorCiudadM(ventas, "Medellín")
        ? "OK"
        : "DIFERENTE"
);
console.log("Total por ciudad:", totalPorCiudad(ventas));

console.log("Unidades por producto:", unidadesPorProducto(ventas));

console.log("Top 3 productos por valor:", topProductosPorValor(ventas, 3));