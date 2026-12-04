// 1. El atributo onclick del HTML llama a esta función y le pasa el evento.
function changeColor(e) {
    console.log("He hecho CLICK en el evento con el manejado INLINE");

    // e.target es el elemento sobre el que se hizo clic.
    e.target.style.backgroundColor = "red";
}

// 2. Selecciona el segundo párrafo mediante su ID.
let example = document.getElementById("example");

function doSomething(e) {
    console.log("He hecho click en el DIV con ID Example");
    e.target.style.color = "green";
}

// Asigna la función a la propiedad onclick para ejecutarla con cada clic.
example.onclick = doSomething;

// 3. Registra el clic del tercer párrafo con addEventListener.
let listener = document.getElementById("listener");

listener.addEventListener("click", e => {
    console.log("He hecho click en el DIV con ID Listener");
    e.target.style.color = "white";
    e.target.style.backgroundColor = "blue";
});

// Actualiza los dos indicadores cada vez que se mueve el ratón.
function showMousePosition(e) {
    let x = document.getElementById("X");
    let y = document.getElementById("Y");

    // pageX y pageY indican la posición del puntero respecto al documento.
    x.textContent = e.pageX;
    y.textContent = e.pageY;
}

// Registra una función con nombre para poder usar la misma referencia al quitarla.
document.querySelector("html").addEventListener("mousemove", showMousePosition);

// Al pulsar el botón, se deja de actualizar la posición del ratón.
document.getElementById("stop").onclick = function (e) {
    document.querySelector("html").removeEventListener("mousemove", showMousePosition);
};