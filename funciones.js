function calcularPrecio(precioUnitario, cantidad) {
   const total = precioUnitario * cantidad;
   return total;
}

console.log(calcularPrecio(5, 2)); 
console.log(calcularPrecio(3, 4));
console.log(calcularPrecio(7, 1));

//funcion decide
function puedeReservar (cantidad){
    if (cantidad <= 2) {
        return true;
    } else {
        return false;
    }
}
if (puedeReservar(2)) {
    console.log("Reserva confirmada");
} else {
    console.log("Lo siento, maximo 2 tazas por personas");
}

//una funcion parecida, generada po AI
function puedeReservar(cantidad) {
    return cantidad <= 2;
}

//50 tazas al dia entre todos los clientes escribir version 