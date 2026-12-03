// Función que comprueba si un número es primo
function esPrimo(num) {

    // Los números menores que 2 no son primos
    if (num < 2) {
        return false;
    }

    // Comprobamos si tiene algún divisor
    for (let i = 2; i < num; i++) {

        if (num % i === 0) {
            return false;
        }
    }

    // Si no encontramos divisores, es primo
    return true;
}


// Obtenemos los elementos del HTML
const inputNumero = document.getElementById("numero");
const botonBuscar = document.getElementById("buscar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonBuscar.addEventListener("click", function () {

    const limite = Number(inputNumero.value);

    const primos = [];

    // Recorremos los números desde 1 hasta el límite
    for (let numero = 1; numero <= limite; numero++) {

        if (esPrimo(numero)) {
            primos.push(numero);
        }
    }

    resultado.textContent =
        `Números primos entre 1 y ${limite}: ${primos.join(", ")}`;

    console.log("Números primos:", primos);
});