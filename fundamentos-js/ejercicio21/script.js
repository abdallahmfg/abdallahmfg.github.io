// Función que devuelve los números mayores que un valor
function filtrarMayores(numeros, valor) {

    return numeros.filter(function (numero) {
        return numero > valor;
    });
}


// Obtenemos los elementos del HTML
const inputNumeros = document.getElementById("numeros");
const inputValor = document.getElementById("valor");
const botonFiltrar = document.getElementById("filtrar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonFiltrar.addEventListener("click", function () {

    // Convertimos el texto introducido en un array de números
    const numeros = inputNumeros.value
        .split(",")
        .map(function (numero) {
            return Number(numero.trim());
        });

    // Obtenemos el valor indicado por el usuario
    const valor = Number(inputValor.value);

    // Filtramos los números mayores que ese valor
    const mayores = filtrarMayores(numeros, valor);

    // Mostramos el resultado
    resultado.textContent =
        `Números mayores que ${valor}: ${mayores.join(", ")}`;

    console.log("Array original:", numeros);
    console.log("Valor:", valor);
    console.log("Números mayores:", mayores);
});