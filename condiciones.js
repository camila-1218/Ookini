//datos de la condición
const cupoCata = 8;
const inscritos = 8;

// condicional de cata abierta o llena
// si el numero de cupos es mayor que el numero inscritos devuelve "hay cupos, abrir reserva"
// si no devuelve "cata lllena, ofrecer lista de espera"

if (cupoCata > inscritos) {
    console.log("Hay cupos, abrir reserva")
} else {
    console.log("Cata Llena,ofrecer lista de espera")
}


//operadores de comparación
8 > 5 // true
3 < 10 // true
8 >= 8 // true
4 <= 9 // true
5 === 5 // true
5 !== 3 // true


//un pedazo de codigo que corre, pero esta mal 

const cantidadTazas = 0;

if (cantidadTazas > 2) {
    console.log("solo puedes reservar maximo 2 tazas")
} else{
    console.log("Reserva confirmada")
}

const cantidadTazasdiarias = 1;

if (cantidadTazasdiarias > 2) {
    console.log("solo puedes reservar maximo 2 tazas")
} else{
    console.log("Reserva confirmada")
}