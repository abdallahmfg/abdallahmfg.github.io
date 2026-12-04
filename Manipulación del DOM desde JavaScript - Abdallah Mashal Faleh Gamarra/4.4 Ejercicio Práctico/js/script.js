// Selecciona las celdas del cuerpo de la tabla. La cabecera queda fuera.
let celdas = document.querySelectorAll("tbody td");

// Resalta la fila y la columna al entrar con el ratón en una celda.
function entrando(e) {
    console.log("entrando");

    // El padre de la celda es su fila <tr>.
    let parent = e.target.parentElement;
    console.log(parent.children);

    // Convierte las celdas de la fila en un array y busca el índice de la celda.
    // Ese índice indica qué columna hay que resaltar en las demás filas.
    let position = Array.from(parent.children).indexOf(e.target);

    // Pinta de rojo todas las celdas de la fila y les da una altura de 70 px.
    Array.from(parent.children).forEach(item => {
        item.style.backgroundColor = "#F00";
        item.style.height = "70px";
    });

    // Sube por las filas anteriores y pinta la celda de la misma columna.
    let filaAnterior = e.target.parentElement.previousElementSibling;
    while (filaAnterior) {
        let celda = filaAnterior.children[position];
        celda.style.backgroundColor = "#F00";
        filaAnterior = filaAnterior.previousElementSibling;
    }

    // Baja por las filas posteriores y repite el cambio en la misma columna.
    let filaPosterior = e.target.parentElement.nextElementSibling;
    while (filaPosterior) {
        let celda = filaPosterior.children[position];
        celda.style.backgroundColor = "#F00";
        filaPosterior = filaPosterior.nextElementSibling;
    }
}

// Quita el resaltado cuando el ratón sale de la celda.
function saliendo(e) {
    console.log("saliendo");
    let parent = e.target.parentElement;

    // Recupera el índice de la columna que se había resaltado.
    let position = Array.from(parent.children).indexOf(e.target);
    console.log(position);

    // Devuelve el fondo blanco y la altura de 50 px a la fila.
    Array.from(parent.children).forEach(item => {
        item.style.backgroundColor = "#FFF";
        item.style.height = "50px";
    });

    // Devuelve el fondo blanco a esa columna en las filas anteriores.
    let filaAnterior = e.target.parentElement.previousElementSibling;
    while (filaAnterior) {
        let celda = filaAnterior.children[position];
        celda.style.backgroundColor = "#FFF";
        filaAnterior = filaAnterior.previousElementSibling;
    }

    // Devuelve el fondo blanco a esa columna en las filas posteriores.
    let filaPosterior = e.target.parentElement.nextElementSibling;
    while (filaPosterior) {
        let celda = filaPosterior.children[position];
        celda.style.backgroundColor = "#FFF";
        filaPosterior = filaPosterior.nextElementSibling;
    }
}

// Registra los dos manejadores en cada celda del cuerpo de la tabla.
celdas.forEach(item => {
    item.addEventListener("mouseenter", entrando);
    item.addEventListener("mouseleave", saliendo);
});