// Busca el elemento con id="special" y lo muestra en la consola.
let special = document.getElementById("special");
console.log(special);

// Aplica el color rojo al elemento seleccionado.
special.style.color = "red";

// Ejemplo: getElementById devuelve null si el ID no existe.
// El aviso se mostraría al descomentar este bloque.
// let element = document.getElementById("another");
//
// if (!element) {
//     alert("No hay ningún elemento con el ID another");
// }

// Selecciona todos los <li> de la página y los devuelve en una NodeList.
let list_elements = document.querySelectorAll("li");
console.log(list_elements);

// Alternativa 1. Bucle for clásico: accede a cada elemento por su índice.
// for (let i = 0; i < list_elements.length; i++) {
//     list_elements[i].style.fontSize = "2rem";
// }

// Alternativa 2. for...of: recorre directamente los elementos.
// for (const item of list_elements) {
//     item.style.fontSize = "2.5rem";
// }

// Alternativa 3. values(): devuelve un iterador con los elementos.
// for (const item of list_elements.values()) {
//     item.style.fontSize = "3rem";
// }

// Opción activa. forEach ejecuta la función una vez por cada <li>.
// En cada vuelta, item es el elemento al que se cambia el tamaño de letra.
list_elements.forEach(item => {
    item.style.fontSize = "0.5rem";
});