// Actualiza la gráfica al pulsar el botón Representar.
document.getElementById("representar").addEventListener("click", event => {
    // Selecciona las filas de datos. Cada fila corresponde a una ciudad.
    let filas = document.querySelectorAll("tbody tr");

    for (let index = 0; index < filas.length; index++) {
        let celdas = filas[index].children;

        // Busca el grupo de barras en la misma posición que la fila.
        // index empieza en 0, mientras que nth-child empieza en 1.
        let graficas = document.querySelector(".graphics > div:nth-child(" + (index + 1) + ")");

        // Empieza en la segunda celda porque la primera contiene el nombre de la ciudad.
        for (let j = 1; j < celdas.length; j++) {
            // Convierte el texto de la celda en un número entero.
            let altura = parseInt(celdas[j].textContent);

            // Resta 1 al índice de la celda para apuntar a la barra correspondiente.
            // Por ejemplo, la celda de 2008 tiene índice 1 y su barra tiene índice 0.
            graficas.children[j - 1].style.height = altura + "px";

            // Muestra la cantidad al dejar el puntero sobre la barra.
            graficas.children[j - 1].title = "Cantidad=" + altura;
        }
    }
});