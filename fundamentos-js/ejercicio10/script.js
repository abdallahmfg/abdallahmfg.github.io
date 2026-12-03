// Función que recibe un array y devuelve su número más grande
function encontrarMayor(numeros) {

    return Math.max(...numeros);
}


// Obtenemos los elementos del HTML
const inputNumeros = document.getElementById("numeros");
const botonBuscar = document.getElementById("buscar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonBuscar.addEventListener("click", function () {

    // Convertimos el texto introducido en un array
    const numeros = inputNumeros.value
        .split(",")
        .map(function (numero) {
            return Number(numero.trim());
        });

    // Buscamos el número mayor
    const mayor = encontrarMayor(numeros);

    resultado.textContent =
        `El número más grande es: ${mayor}`;

    console.log("Array:", numeros);
    console.log("Número más grande:", mayor);
});