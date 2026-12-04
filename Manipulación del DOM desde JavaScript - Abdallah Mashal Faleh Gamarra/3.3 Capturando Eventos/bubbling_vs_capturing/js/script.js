// Manejador compartido por los dos ejemplos de propagación.
function showContent(e) {
    // Muestra el objeto del evento para poder inspeccionarlo en la consola.
    console.log(e);

    // e.target es la caja donde se hizo clic.
    // this es la caja cuyo manejador se está ejecutando en ese momento.
    alert("El elemento se origión en " + e.target.id + " y ahora estoy en" + this.id);
}

// Selecciona las tres cajas anidadas de cada demostración.
let bubblingDivs = document.querySelectorAll("#bubbling div");
let capturingDivs = document.querySelectorAll("#capturing div");

// Ejemplo de bubbling. Si descomentas este bloque y pulsas C,
// el manejador se ejecutará primero en C, después en B y por último en A.
// bubblingDivs.forEach(function(item) {
//     item.addEventListener('click', showContent);
// });

// El tercer argumento, true, registra el manejador en la fase de captura.
// Al pulsar F, el manejador se ejecuta en el orden D → E → F.
capturingDivs.forEach(function(item) {
    item.addEventListener('click', showContent, true);
});