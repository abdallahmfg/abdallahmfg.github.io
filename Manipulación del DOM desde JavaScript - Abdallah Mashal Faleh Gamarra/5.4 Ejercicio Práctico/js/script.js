// Construye una tabla cada vez que se pulsa el botón.
document.getElementById("build").addEventListener("click", event => {
    // Lee los campos por su orden en el HTML.
    // .value devuelve texto y la comparación de los bucles lo convierte a número.
    let filas = document.querySelectorAll("input")[0].value;
    let columnas = document.querySelectorAll("input")[1].value;

    // Si ya hay una tabla, la retira para mostrar solo la nueva.
    if (document.querySelector("table")) {
        document.querySelector("table").remove();
    }

    // Crea la tabla. Se insertará en la página cuando esté completa.
    let tabla = document.createElement("table");

    // El bucle exterior crea una fila por cada valor de i.
    for (let i = 0; i < filas; i++) {
        let row = document.createElement("tr");

        // El bucle interior crea todas las celdas de la fila.
        for (let j = 0; j < columnas; j++) {
            let cell = document.createElement("td");

            // Muestra la posición como «fila,columna». La primera celda es 0,0.
            let text = document.createTextNode(i + "," + j);
            cell.append(text);

            // Añade la celda a la fila que se está construyendo.
            row.append(cell);
        }

        // Añade la fila completa a la tabla.
        tabla.append(row);
    }

    // Muestra la tabla en la consola y la añade debajo de los controles.
    console.log(tabla);
    document.querySelector(".container").append(tabla);
});