// Función que recibe un array y lo ordena de menor a mayor
function ordenarNumeros(numeros) {

    return numeros.sort(function (a, b) {
        return a - b;
    });
}


// Obtenemos los elementos del HTML
const inputNumeros = document.getElementById("numeros");
const botonOrdenar = document.getElementById("ordenar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonOrdenar.addEventListener("click", function () {

    // Convertimos el texto introducido en un array de números
    const numeros = inputNumeros.value
        .split(",")
        .map(function (numero) {
            return Number(numero.trim());
        });

    // Ordenamos los números
    const numerosOrdenados = ordenarNumeros(numeros);

    resultado.textContent =
        `Números ordenados: ${numerosOrdenados.join(", ")}`;

    console.log("Array ordenado:", numerosOrdenados);
});