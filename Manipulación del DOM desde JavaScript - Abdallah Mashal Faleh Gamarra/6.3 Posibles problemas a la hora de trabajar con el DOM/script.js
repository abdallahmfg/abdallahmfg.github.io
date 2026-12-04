// 1. BATCHING: agrupar las lecturas y escrituras del DOM.

// MAL: se lee el ancho, se cambia y se vuelve a leer.
// La segunda lectura puede obligar al navegador a recalcular el diseño.
const width = element.clientWidth + 10;
element.style.width = width + 'px';
const width2 = element.clientWidth + 10;
element.style.width = width2 + 'px';

// MEJOR: se calculan ambos valores antes de modificar el elemento.
// Como la segunda asignación sobrescribe la primera, si solo interesa
// el ancho final basta con aplicar width2.
const width = element.clientWidth + 10;
const width2 = element.clientWidth + 20;

element.style.width = width + 'px';
element.style.width = width2 + 'px';


// 2. EVITAR MODIFICAR EL DOM DENTRO DE UN BUCLE.

// MAL: en cada vuelta se busca el mismo elemento, se lee su texto y se actualiza.
for (let i = 0; i < 10; i++) {
    document.querySelector('.result').innerText += i;
}

// MEJOR: se prepara el texto en una variable y se actualiza la página una vez.
let resultado = '';
for (let i = 0; i < 10; i++) {
    resultado += i;
}
document.querySelector('.result').innerText = resultado;


// 3. GUARDAR DATOS QUE SE REPITEN EN UN BUCLE.

// Esta versión consulta items.length cada vez que comprueba la condición.
let items = document.querySelectorAll(".items");
for (let index = 0; index < items.length; index++) {
    ... // Marcador para la operación que se haría con cada elemento.
}

// Esta versión guarda la longitud antes de empezar.
// querySelectorAll devuelve una colección estática, así que aquí la diferencia
// de rendimiento suele ser pequeña.
let items = document.querySelectorAll(".items");
let tam = items.length;
for (let index = 0; index < tam; index++) {
    ... // Marcador para la operación que se haría con cada elemento.
}


// 4. AGRUPAR ESTILOS EN UNA CLASE CSS.

// Se asigna cada propiedad de estilo desde JavaScript.
let element = document.querySelector(".a");
element.style.width = '100px';
element.style.color = '#FFF';

// Con una clase, JavaScript activa el estilo y el CSS define sus propiedades.
/*
En CSS:
.a-style {
    color: #FFF;
    width: 100px;
}
*/
let element = document.querySelector(".a");
element.classList.add("a-style");


// 5. PREPARAR VARIOS NODOS ANTES DE INSERTARLOS EN LA PÁGINA.

// Esta versión modifica la lista del documento en cada vuelta.
let lista = document.querySelector("ul");
for (let index = 0; index < 1000; index++) {
    let list_item = document.createElement("li");
    let texto = document.createTextNode(index);

    list_item.append(texto);
    lista.append(list_item);
}

// Esta versión prepara los <li> en un DocumentFragment fuera de la página.
let lista = document.querySelector("ul");
let fragment = document.createDocumentFragment();

for (let index = 0; index < 1000; index++) {
    let list_item = document.createElement("li");
    let texto = document.createTextNode(index);

    list_item.append(texto);
    fragment.append(list_item);
}

// Una sola llamada mueve todos los <li> del fragmento al final de la lista.
lista.append(fragment);