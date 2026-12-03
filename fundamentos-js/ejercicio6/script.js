// Obtenemos los elementos del HTML
const inputNumero = document.getElementById("numero");
const botonComprobar = document.getElementById("comprobar");
const resultado = document.getElementById("resultado");

// Ejecutamos el código cuando el usuario pulsa el botón
botonComprobar.addEventListener("click", function () {

    // Obtenemos el valor introducido y lo convertimos a número
    const numero = Number(inputNumero.value);

    // Comprobamos si es par o impar
    if (numero % 2 === 0) {

        resultado.textContent =
            `${numero} es un número par.`;

        console.log(numero + " es par.");

    } else {

        resultado.textContent =
            `${numero} es un número impar.`;

        console.log(numero + " es impar.");
    }
});