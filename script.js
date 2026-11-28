function calcularPrecio(precioUnitario, cantidad) {
    const total = precioUnitario * cantidad;
    return total;
}

//function puedeReservar(cantidad) {
//  return cantidad <= 2;
//}

function puedeReservar(tazasDisponibles) {
    return tazasDisponibles > 0;
}



//const botonReservar = document.querySelector('#boton-reservar');

//botonReservar.addEventListener('click', function () {
  //  console.log();
//});

const botonReservar = document.querySelector('#boton-reservar');
const contadorTazas = document.querySelector('#contador-tazas');

botonReservar.addEventListener('click', function () {
    const tazasActuales = Number(contadorTazas.textContent);

    if (puedeReservar(tazasActuales)) {
        contadorTazas.textContent = tazasActuales - 1;
    } else {
        botonReservar.textContent = "Sin cupos";
        botonReservar.disabled = true;
    }
    });

botonReservar.addEventListener('click', function () {
    alert("Reserva exitosa")
});

botonReservar.addEventListener('click', function () {
    const tazasactuales = Number(contadorTazas.textContent);

    if (tazasactuales <= 0) {
        alert("No hay tazas disponibles");
    }
    });

