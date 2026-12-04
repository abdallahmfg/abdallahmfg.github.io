// Guarda una referencia a la última fila retirada con el botón Remove.
let deletedRow;

// removeChild se llama sobre el padre y recibe el hijo que debe quitar.
const removeChild = document.getElementById("removeChild");
removeChild.addEventListener('click', e => {
    let tbody = document.querySelector("tbody");

    // Quita la primera fila del cuerpo de la tabla.
    tbody.removeChild(document.querySelector("tbody tr"));
});

// remove se llama directamente sobre el elemento que se va a quitar.
const remove = document.getElementById("remove");
remove.addEventListener('click', e => {
    // Guarda la última fila antes de retirarla de la tabla.
    deletedRow = document.querySelector("tbody").lastElementChild;

    console.log("------------ ELEMENTO A BORRAR ------------");
    console.log(deletedRow);

    // Antes de llamar a remove(), el padre de la fila es el <tbody>.
    console.log("------------- PADRE DEL ELEMENTO ANTES DE BORRAR ------------");
    console.log(deletedRow.parentElement);

    deletedRow.remove();

    // La fila queda fuera de la tabla y la variable sigue apuntando a ella.
    console.log("------------- COMPRUEBO QUE EL ELEMENTO EXISTE DESPUÉS DE BORRARLO  ------------");
    console.log(deletedRow);

    // Ahora la fila está separada del árbol y parentElement devuelve null.
    console.log("------------- PADRE DEL ELEMENTO DESPUÉS DE BORRAR ------------");
    console.log(deletedRow.parentElement);
});

// Vuelve a insertar la fila guardada al final del <tbody>.
const recover = document.getElementById("recover");
recover.addEventListener('click', e => {
    if (deletedRow) {
        // append inserta el mismo nodo. Pulsar otra vez no crea una copia.
        document.getElementsByTagName("tbody")[0].append(deletedRow);
    } else {
        alert("Aún no se ha borrado la fila");
    }
});