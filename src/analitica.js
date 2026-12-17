const ventas = require("./datos");

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total += valorVenta(venta);
    }
    return total;
}

function totalUnidades(ventas) {
    let unidades = 0;
    
    for (const venta of ventas) {
        unidades += venta.cantidad;
    }

    return unidades;
}

function ventaMayor(ventas) {
    if (ventas.length === 0) {
        return null
    }

    let mayor = ventas[0];

    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }
    return mayor;
}

function ticketPromedio(ventas) {
    let total = 0;
    let contador = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
            contador++;
        }
    }
     
    if (contador === 0) {
        return 0;
    }

    return total / contador;
}

const normalizar = (texto) => texto.trim().toLowerCase();

function ventasPorCiudad(ventas, ciudad) {
        let total = 0;

        for (const venta of ventas){
            if (normalizar(venta.ciudad) === normalizar(ciudad)) {
                total += valorVenta(venta);
            }
        }
        return total; 
}

const unaVenta = [ventas[0]];
const sinVentas = [];

console.log("--ARREGLO COMPLETO--");
console.log("Total vendido:", totalVendido(ventas));
console.log("Unidades:", totalUnidades(ventas));
console.log("Venta mayor:", ventaMayor(ventas));
console.log("Ticket promedio:", ticketPromedio(ventas));
console.log("Medellín:", ventasPorCiudad(ventas, "Medellín"));

console.log("--UNA SOLA VENTA--");
console.log("Total vendido:", totalVendido(unaVenta));
console.log("Unidades:", totalUnidades(unaVenta));
console.log("Venta mayor:", ventaMayor(unaVenta));
console.log("Ticket promedio:", ticketPromedio(unaVenta));
console.log("Medellín:", ventasPorCiudad(unaVenta, "Medellín"));

console.log("--ARREGLO VACÍO--");
console.log("Total vendido:", totalVendido(sinVentas));
console.log("Unidades:", totalUnidades(sinVentas));
console.log("Venta mayor:", ventaMayor(sinVentas));
console.log("Ticket promedio:", ticketPromedio(sinVentas));
console.log("Medellín:", ventasPorCiudad(sinVentas, "Medellín"));

function totalVendidoM(ventas) {
    return ventas.reduce((total,venta) =>{
        return total + valorVenta(venta);
    }, 0); 
}

function totalUnidadesM(ventas) {
    return ventas.reduce((total, venta) => {
        return total + venta.cantidad;
    }, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    return ventas
        .filter(venta => normalizar(venta.ciudad) === normalizar(ciudad))
        .reduce((total, venta) => total + valorVenta(venta), 0);
}
function totalPorCiudad(ventas) {
    const totales = ventas.reduce((acumulado, venta) =>{
        const ciudad = normalizar(venta.ciudad);
        const total = valorVenta(venta);

        acumulado[ciudad] = (acumulado[ciudad] || 0) + total;

        return acumulado;
    }, {});

    return Object.entries(totales).map(([ciudad, total]) =>({
        ciudad,
        total
    }));
}

function unidadesPorProducto(ventas) {
    return ventas.reduce((acumulado, venta) => {
        const producto = venta.producto;

        acumulado[producto] = (acumulado[producto] || 0) + venta.cantidad;

        return acumulado;
    }, {});
}

function topProductosPorValor(ventas, k) {
    const totales = ventas.reduce((acumulado, venta) => {
        const producto = venta.producto;
        const total = valorVenta(venta);

        acumulado[producto] = (acumulado[producto] || 0) + total;

        return acumulado;
    }, {});

    const productos = Object.entries(totales);

    const ordenados = [...productos].sort((a, b) => b[1] - a[1]);

    return ordenados.slice(0, k);
}



module.exports = {
    valorVenta,
    totalVendido,
    totalUnidades,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    totalUnidadesM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
};