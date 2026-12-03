// Función que encuentra la palabra más larga de una frase
function palabraMasLarga(frase) {

    // Dividimos la frase en palabras
    const palabras = frase.split(" ");

    // Guardamos inicialmente la primera palabra
    let masLarga = palabras[0];

    // Recorremos el array
    for (let i = 1; i < palabras.length; i++) {

        // Comparamos la longitud de cada palabra
        if (palabras[i].length > masLarga.length) {
            masLarga = palabras[i];
        }
    }

    return masLarga;
}


// Obtenemos los elementos del HTML
const inputFrase = document.getElementById("frase");
const botonBuscar = document.getElementById("buscar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonBuscar.addEventListener("click", function () {

    const frase = inputFrase.value.trim();

    // Comprobamos que el usuario haya escrito algo
    if (frase === "") {
        resultado.textContent = "Introduce una frase válida.";
        return;
    }

    const palabra = palabraMasLarga(frase);

    resultado.textContent =
        `La palabra más larga es "${palabra}" y tiene ${palabra.length} letras.`;

    console.log("Palabra más larga:", palabra);
});