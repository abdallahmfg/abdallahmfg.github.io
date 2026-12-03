// Función que genera un número aleatorio entero
// entre un valor mínimo y un valor máximo
function azar(minimo, maximo) {

    return Math.floor(
        Math.random() * (maximo - minimo + 1)
    ) + minimo;
}


// Obtenemos los elementos del HTML
const inputMinimo = document.getElementById("minimo");
const inputMaximo = document.getElementById("maximo");
const botonGenerar = document.getElementById("generar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonGenerar.addEventListener("click", function () {

    const minimo = Number(inputMinimo.value);
    const maximo = Number(inputMaximo.value);

    const numeroAleatorio = azar(minimo, maximo);

    resultado.textContent =
        `Número aleatorio entre ${minimo} y ${maximo}: ${numeroAleatorio}`;

    console.log("Número aleatorio:", numeroAleatorio);
});