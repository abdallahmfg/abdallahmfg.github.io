// Crea una tarjeta con un título y una X para eliminarla.
function createTask(title) {
    let task = document.createElement("div");
    let titulo = document.createElement("p");
    let close = document.createElement("p");

    // createTextNode inserta el título como texto literal.
    let texto = document.createTextNode(title);
    let x = document.createTextNode("X");

    titulo.append(texto);
    close.append(x);

    // La X de una tarjeta nueva recibe su manejador al crearla.
    close.addEventListener("click", deleteTask);

    task.classList.add("task");
    task.append(titulo);
    task.append(close);
    task.draggable = true;

    task.addEventListener("dragstart", event => {
        console.log("dragStart");

        // Guarda el título en dataTransfer para leerlo al soltar la tarjeta.
        event.dataTransfer.setData("name", event.target.children[0].textContent);

        // Marca la tarjeta original para poder quitarla después de la suelta.
        event.target.setAttribute("id", "draggable");
        console.log(event.target.children[0].textContent);
    });

    return task;
}

// Lee el campo de texto cuando se pulsa Add Task.
document.querySelector(".btn").addEventListener("click", event => {
    let taskName = document.querySelector("input").value;

    if (!taskName) {
        alert("No hay nada que añadir");
    } else {
        // Las tareas nuevas se añaden al final de la columna TO DO.
        document.querySelector(".todo .tasks").append(createTask(taskName));

        // Vacía el campo para que se pueda escribir otra tarea.
        document.querySelector("input").value = "";
    }
});

// Al pulsar una X, elimina su elemento padre, que es la tarjeta completa.
function deleteTask(event) {
    event.target.parentElement.remove();
}

// Registra el clic en las X de las tarjetas que ya venían en el HTML.
let borrarXs = document.getElementsByClassName("close");

Array.from(borrarXs).forEach(element => {
    element.addEventListener("click", deleteTask);
});

// Habilita el arrastre en las tarjetas iniciales y registra su manejador.
let tasks = document.querySelectorAll(".task");

tasks.forEach(element => {
    element.draggable = true;

    element.addEventListener("dragstart", event => {
        event.dataTransfer.setData("name", event.target.children[0].textContent);
        event.target.setAttribute("id", "draggable");
    });
});

// Las listas de las tres columnas pueden recibir tarjetas.
let tasks_list = document.querySelectorAll(".tasks");

tasks_list.forEach(lista => {
    lista.addEventListener("dragover", function(event) {
        // Cancela el comportamiento predeterminado para permitir la suelta.
        event.preventDefault();
    });

    lista.addEventListener("drop", function(event) {
        event.preventDefault();

        // Recupera el título guardado al iniciar el arrastre.
        let name = event.dataTransfer.getData("name");

        // closest encuentra la lista de destino aunque la suelta caiga sobre una tarjeta.
        event.target.closest(".tasks").append(createTask(name));

        // El cambio de columna se hace creando una tarjeta nueva y retirando la original.
        document.getElementById("draggable").remove();
    });
});