// Pedimos al usuario el primer número
const numero1 = Number(prompt("Introduce el primer número:"));

// Pedimos al usuario el segundo número
const numero2 = Number(prompt("Introduce el segundo número:"));

// Calculamos la suma
const suma = numero1 + numero2;

// Mostramos el resultado en la consola
console.log("La suma es:", suma);

// Mostramos también el resultado en la página
const resultado = document.getElementById("resultado");

resultado.textContent =
    `La suma de ${numero1} y ${numero2} es ${suma}.`;