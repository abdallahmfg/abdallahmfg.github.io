// Pedimos un número al usuario
const numero = Number(prompt("Introduce un número:"));

// Obtenemos la zona donde mostraremos el resultado
const resultado = document.getElementById("resultado");

// Comprobamos si el número es par o impar
if (numero % 2 === 0) {

    console.log(numero + " es un número par.");

    resultado.textContent =
        `${numero} es un número par.`;

} else {

    console.log(numero + " es un número impar.");

    resultado.textContent =
        `${numero} es un número impar.`;
}