// Función que comprueba si una palabra es un palíndromo
function esPalindromo(palabra) {

    // Convertimos la palabra a minúsculas
    const palabraOriginal = palabra.toLowerCase();

    // Invertimos la palabra
    const palabraInvertida = palabraOriginal
        .split("")
        .reverse()
        .join("");

    // Comparamos la palabra original con la invertida
    return palabraOriginal === palabraInvertida;
}


// Obtenemos los elementos del HTML
const inputPalabra = document.getElementById("palabra");
const botonComprobar = document.getElementById("comprobar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonComprobar.addEventListener("click", function () {

    const palabra = inputPalabra.value;

    if (esPalindromo(palabra)) {

        resultado.textContent =
            `"${palabra}" es un palíndromo.`;

        console.log(palabra + " es un palíndromo.");

    } else {

        resultado.textContent =
            `"${palabra}" no es un palíndromo.`;

        console.log(palabra + " no es un palíndromo.");
    }
});