// Función que cuenta cuántas palabras tiene una frase
function contarPalabras(frase) {

    // Eliminamos espacios al principio y al final
    frase = frase.trim();

    // Si la frase está vacía, devolvemos 0
    if (frase === "") {
        return 0;
    }

    // Dividimos la frase en palabras
    const palabras = frase.split(" ");

    return palabras.length;
}


// Obtenemos los elementos del HTML
const inputFrase = document.getElementById("frase");
const botonContar = document.getElementById("contar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonContar.addEventListener("click", function () {

    const frase = inputFrase.value;

    const numeroPalabras = contarPalabras(frase);

    resultado.textContent =
        `La frase tiene ${numeroPalabras} palabras.`;

    console.log("Frase:", frase);
    console.log("Número de palabras:", numeroPalabras);
});