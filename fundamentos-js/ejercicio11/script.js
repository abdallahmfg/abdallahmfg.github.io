// Obtenemos los elementos del HTML
const botonGenerar = document.getElementById("generar");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonGenerar.addEventListener("click", function () {

    // Array donde guardaremos los 100 números generados
    const numeros = [];

    // Array para contar cuántas veces aparece cada número
    const contador = new Array(21).fill(0);


    // Generamos 100 números aleatorios entre 1 y 20
    for (let i = 0; i < 100; i++) {

        const numero = Math.floor(Math.random() * 20) + 1;

        numeros.push(numero);

        contador[numero]++;
    }


    // Mostramos los números generados en consola
    console.table(numeros);

    // Limpiamos el resultado anterior
    resultado.innerHTML = "";


    // Mostramos únicamente los números que han aparecido
    for (let numero = 1; numero <= 20; numero++) {

        if (contador[numero] > 0) {

            const parrafo = document.createElement("p");

            parrafo.textContent =
                `El número ${numero} ha aparecido ${contador[numero]} veces.`;

            resultado.appendChild(parrafo);
        }
    }


    // Mostramos también el contador en consola
    console.table(contador);
});