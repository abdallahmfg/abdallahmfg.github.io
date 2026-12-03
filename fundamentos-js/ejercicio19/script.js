// Función que calcula el promedio de un array de números
function calcularPromedio(numeros) {

    // Sumamos todos los números usando reduce()
    const suma = numeros.reduce(function (acumulador, numero) {
        return acumulador + numero;
    }, 0);

    // Dividimos la suma entre la cantidad de elementos
    return suma / numeros.length;
}


// Obtenemos los elementos del HTML
const inputNumeros = document.getElementById("numeros");
const botonCalcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonCalcular.addEventListener("click", function () {

    // Convertimos el texto introducido en un array de números
    const numeros = inputNumeros.value
        .split(",")
        .map(function (numero) {
            return Number(numero.trim());
        });

    // Calculamos el promedio
    const promedio = calcularPromedio(numeros);

    resultado.textContent =
        `El promedio es: ${promedio}`;

    console.log("Array:", numeros);
    console.log("Promedio:", promedio);
});