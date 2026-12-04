// Selecciona la primera lista <ul> del documento.
const list = document.querySelector("ul");

// parentNode devuelve el nodo padre directo. Aquí es el <div class="container">.
console.log("---- NODO PADRE DE LA LISTA");
console.log(list.parentNode);

// parentElement devuelve el padre si es un elemento. Aquí devuelve el mismo <div>.
console.log("----- ETIQUETA PADRE DE LA LISTA ----");
console.log(list.parentElement);

// closest comprueba primero la propia lista y luego sube por sus antecesores
// hasta encontrar el primer elemento que coincide con ".container".
console.log("------- ANTECESOR MÁS CERCANO CON LA CLASE CONTAINER");
console.log(list.closest(".container"));

// Muestra la lista completa en la consola.
console.log("------ LISTA ------");
console.log(list);

// childNodes incluye los <li> y los nodos de texto creados por los saltos de línea y espacios.
console.log("-------- NODOS HIJOS ------");
console.log(list.childNodes);

// children devuelve solo los elementos hijos directos. Aquí son los cuatro <li>.
console.log("--------- ETIQUETAS HIJAS -------");
console.log(list.children);

// Los índices empiezan en 0. La posición 1 corresponde a «Sección 2».
console.log("---------- SEGUNDO HIJO ---------");
console.log(list.children[1]);

// En este HTML, el primer nodo hijo es el espacio en blanco antes del primer <li>.
console.log("------ PRIMER HIJO NODO ---------");
console.log(list.firstChild);

// firstElementChild devuelve el primer <li>, el de «Sección 1».
console.log("------ PRIMER HIJO ETIQUETA ---------");
console.log(list.firstElementChild);

// El último nodo hijo contiene el salto de línea antes de </ul>.
console.log("------ ULTIMO HIJO NODO ---------");
console.log(list.lastChild);

// lastElementChild devuelve el último <li>, el de «Sección 4».
console.log("------ ULTIMO HIJO ETIQUETA ---------");
console.log(list.lastElementChild);

// Los nodos justo antes y después del primer <li> son nodos de texto.
console.log("----- NODOS HERMANOS (anterior y posterior ) DEL PRIMER HIJO ETIQUETA------")
console.log(list.children[0].previousSibling);
console.log(list.children[0].nextSibling);

// El primer <li> no tiene un elemento hermano anterior, así que devuelve null.
// Su siguiente elemento hermano es el <li> de «Sección 2».
console.log("----- ETIQUETAS HERMANAS (anterior y posterior ) DEL PRIMER HIJO ETIQUETA------")
console.log(list.children[0].previousElementSibling);
console.log(list.children[0].nextElementSibling);