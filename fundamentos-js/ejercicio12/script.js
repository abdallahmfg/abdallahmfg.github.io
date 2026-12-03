// Función que recibe un array y devuelve solo los números pares
function filtrarPares(numeros) {

    return numeros.filter(function (numero) {
        return numero % 2 === 0;
    });
}


// Obtenemos los elementos del HTML
const inputNumeros = document.getElementById("numeros");
const botonFiltrar = document.getElementById("filtrar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonFiltrar.addEventListener("click", function () {

    // Convertimos el texto en un array de números
    const numeros = inputNumeros.value
        .split(",")
        .map(function (numero) {
            return Number(numero.trim());
        });

    // Filtramos los números pares
    const pares = filtrarPares(numeros);

    resultado.textContent =
        `Números pares: ${pares.join(", ")}`;

    console.log("Array original:", numeros);
    console.log("Números pares:", pares);
});