// Crea un <li> con un nodo de texto y lo añade al final de la lista.
document.getElementById("appendNode").addEventListener('click', e => {
    let element = document.createElement("li");
    let text = document.createTextNode("SECCIÓN D");

    element.append(text);
    document.querySelector("ul").append(element);
});

// append convierte la cadena en un nodo de texto.
// Por eso las etiquetas <li> se muestran escritas en la página.
document.getElementById("appendString").addEventListener('click', e => {
    document.querySelector("ul").append("<li>SECCIÓN TEXTO</li>");
});

// Crea un <li> y lo coloca al principio de la lista con prepend.
document.getElementById("prependNode").addEventListener('click', e => {
    let element = document.createElement("li");
    let text = document.createTextNode("SECCIÓN PRE-A");

    element.append(text);
    document.querySelector("ul").prepend(element);
});

// before inserta el párrafo como hermano anterior del <ul>.
document.getElementById("beforeNode").addEventListener('click', e => {
    let element = document.createElement("p");
    let texto = document.createTextNode("Párrafo a añadir antes de la lista");

    element.append(texto);
    document.querySelector("ul").before(element);
});

// Al pasarle una cadena, before inserta texto literal delante de la lista.
document.getElementById("beforeString").addEventListener('click', e => {
    document.querySelector("ul").before("<p>ESTE PÁRRAFO NO ES HTML</p>");
});

// after inserta el párrafo justo después del <ul>, dentro del mismo contenedor.
document.getElementById("afterNode").addEventListener('click', e => {
    let element = document.createElement("p");
    let texto = document.createTextNode("Párrafo a añadir después de la tabla");

    element.append(texto);
    document.querySelector("ul").after(element);
});

// cloneNode(true) copia la última fila con todas sus celdas y su contenido.
document.getElementById("cloneNode").addEventListener('click', e => {
    let element = document.querySelector("tbody").lastElementChild.cloneNode(true);

    // Inserta la copia al final del cuerpo de la tabla.
    document.querySelector("tbody").append(element);
});

// Construye una fila nueva y usa replaceWith para sustituir la primera del tbody.
document.getElementById("replaceWith").addEventListener('click', e => {
    let fila = document.createElement("tr");
    let celda = document.createElement("th");

    // La única celda de la fila ocupará las cuatro columnas.
    celda.setAttribute("colspan", 4);
    let contenido = document.createTextNode("REEMPLAZO");

    celda.append(contenido);
    fila.append(celda);

    document.querySelector("tbody").firstElementChild.replaceWith(fila);
});

// innerHTML conserva la última fila y reemplaza sus celdas por una sola.
document.getElementById("innerHTML").addEventListener('click', e => {
    document.querySelector("tbody").lastElementChild.innerHTML = "<th colspan='4'>E</th>";
});

// insertAdjacentHTML interpreta las cadenas como HTML y las inserta en la posición indicada.
document.getElementById("insertAdjacentHTML").addEventListener('click', e => {
    // beforebegin coloca el título de la tabla justo antes del <thead>.
    document.querySelector("thead").insertAdjacentHTML(
        "beforebegin",
        "<caption>TABLA DE MUESTRA</caption>"
    );

    // beforeend inserta contenido al final del <tbody>.
    // Al interpretar el <th> suelto, el navegador crea la fila que lo contiene.
    document.querySelector("tbody").insertAdjacentHTML(
        "beforeend",
        "<th colspan='4'>CON INSERTADJACENTHTML</th>"
    );
});