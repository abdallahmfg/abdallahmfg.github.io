// Creamos un array vacío
const numeros = [];

// Generamos 100 números aleatorios entre 1 y 100
for (let i = 0; i < 100; i++) {
    numeros.push(Math.floor(Math.random() * 100) + 1);
}

// Mostramos el array completo en forma de tabla
console.table(numeros);

// Obtenemos los elementos del HTML
const botonFiltrar = document.getElementById("filtrar");
const resultado = document.getElementById("resultado");

// Cuando se pulse el botón
botonFiltrar.addEventListener("click", function () {

    // Obtenemos los valores introducidos por el usuario
    const minimo = Number(document.getElementById("minimo").value);
    const maximo = Number(document.getElementById("maximo").value);

    // Filtramos los números que estén dentro del rango
    const filtrados = numeros.filter(function (numero) {
        return numero >= minimo && numero <= maximo;
    });

    // Mostramos también el resultado filtrado en consola
    console.table(filtrados);

    // Mostramos el resultado en una capa distinta de la página
    resultado.textContent =
        `Números entre ${minimo} y ${maximo}: ${filtrados.join(", ")}`;
});