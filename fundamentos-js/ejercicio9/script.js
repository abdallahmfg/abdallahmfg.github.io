// Función que recibe una cadena y devuelve la cadena invertida
function invertirCadena(cadena) {

    return cadena
        .split("")
        .reverse()
        .join("");
}


// Obtenemos los elementos del HTML
const inputCadena = document.getElementById("cadena");
const botonInvertir = document.getElementById("invertir");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonInvertir.addEventListener("click", function () {

    const cadena = inputCadena.value;

    const cadenaInvertida = invertirCadena(cadena);

    resultado.textContent =
        `Cadena invertida: ${cadenaInvertida}`;

    console.log("Cadena original:", cadena);
    console.log("Cadena invertida:", cadenaInvertida);
});