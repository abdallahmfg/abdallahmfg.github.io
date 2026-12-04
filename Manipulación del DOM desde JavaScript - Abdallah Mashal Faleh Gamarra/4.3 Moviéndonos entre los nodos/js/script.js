// Recorre el árbol del DOM encadenando propiedades hasta volver al <ul>.
let lista = document.querySelector("ul") // Selecciona la primera lista.
    .children[0]                         // Baja al primer <li>.
    .parentElement                       // Sube al <ul>.
    .parentElement                       // Sube al <div class="container">.
    .firstChild                          // Toma el nodo de texto antes del <ul>.
    .nextElementSibling;                 // Pasa al siguiente elemento, el <ul>.

// Aplica el color rojo al <ul>. Los enlaces pueden conservar su color propio
// porque el navegador aplica un estilo específico a las etiquetas <a>.
lista.style.color = "red";