// innerHTML cambia el contenido del párrafo y conserva el <p>.
// El navegador interpreta <b> como HTML y muestra «todos!!!» en negrita.
const inner = document.getElementById("inner");
inner.innerHTML = "Hola a <b>todos!!!</b>";

// outerHTML sustituye el párrafo entero por una lista con dos elementos.
const outer = document.getElementById("outer");
outer.outerHTML = "<ul><li>A</li><li>B</li></ul>";

// innerText inserta texto literal. Las etiquetas <b> y </b>
// aparecen escritas en la página, sin poner el texto en negrita.
const text = document.getElementById("text");
text.innerText = "<b>Adiós a todos</b>";

// El atributo title muestra un mensaje al dejar el ratón sobre el párrafo.
inner.title = "Mensaje al pasar el ratón por encima";

// Cambia el ID del párrafo de "inner" a "NO".
// La variable inner sigue apuntando al mismo elemento.
inner.id = "NO";