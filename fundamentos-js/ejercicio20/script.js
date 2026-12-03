// Obtenemos los elementos del HTML
const inputTexto = document.getElementById("texto");
const botonConvertir = document.getElementById("convertir");
const resultadoMayusculas = document.getElementById("mayusculas");
const resultadoMinusculas = document.getElementById("minusculas");


// Ejecutamos el código al pulsar el botón
botonConvertir.addEventListener("click", function () {

    const texto = inputTexto.value;

    // Convertimos el texto a mayúsculas
    const textoMayusculas = texto.toUpperCase();

    // Convertimos el texto a minúsculas
    const textoMinusculas = texto.toLowerCase();

    // Mostramos los resultados
    resultadoMayusculas.textContent =
        `Mayúsculas: ${textoMayusculas}`;

    resultadoMinusculas.textContent =
        `Minúsculas: ${textoMinusculas}`;

    console.log("Texto original:", texto);
    console.log("Mayúsculas:", textoMayusculas);
    console.log("Minúsculas:", textoMinusculas);
});