// Selecciona los dos botones por su ID y el primer elemento de clase container.
let normal = document.getElementById("normal");
let simular = document.getElementById("simular");
let container = document.getElementsByClassName("container")[0];

// El manejador responde tanto al doble clic del usuario como al generado por código.
normal.addEventListener("dblclick", e => {
    alert("He hecho doble click en el botón con el texto HANDLER PROPIO");
});

// Escucha el evento personalizado que cambiará el fondo del contenedor.
container.addEventListener("colorChange", e => {
    e.target.style.backgroundColor = "red";
});

// Un solo clic en el segundo botón inicia los dos eventos.
simular.addEventListener("click", function(e) {
    // Crea un evento de ratón de tipo doble clic y lo envía al primer botón.
    let event = new MouseEvent("dblclick");
    normal.dispatchEvent(event);

    // Después de cerrar la alerta, se envía colorChange al contenedor.
    let myEvent = new Event("colorChange");
    container.dispatchEvent(myEvent);
});