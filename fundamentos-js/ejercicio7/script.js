// Función que cuenta las vocales de una palabra
function contarVocales(palabra) {

    // Definimos las vocales que vamos a buscar
    const vocales = "aeiouAEIOU";

    let contador = 0;

    // Recorremos cada carácter de la palabra
    for (let i = 0; i < palabra.length; i++) {

        // Comprobamos si el carácter actual es una vocal
        if (vocales.includes(palabra[i])) {
            contador++;
        }
    }

    return contador;
}


// Obtenemos los elementos del HTML
const inputPalabra = document.getElementById("palabra");
const botonContar = document.getElementById("contar");
const resultado = document.getElementById("resultado");

// Ejecutamos el código al pulsar el botón
botonContar.addEventListener("click", function () {

    const palabra = inputPalabra.value;

    const numeroVocales = contarVocales(palabra);

    resultado.textContent =
        `La palabra "${palabra}" tiene ${numeroVocales} vocales.`;

    console.log(
        `La palabra "${palabra}" tiene ${numeroVocales} vocales.`
    );
});