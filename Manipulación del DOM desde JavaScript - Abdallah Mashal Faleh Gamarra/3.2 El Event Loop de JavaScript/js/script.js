// A entra en la pila de llamadas y llama a B antes de terminar.
function myFunctionA() {
    console.log("Estoy en A");
    myFunctionB();
}

// B se coloca encima de A en la pila y llama a C.
function myFunctionB() {
    console.log("Estoy en B");
    myFunctionC();
}

// C registra su mensaje y termina. Después terminan B y A, en ese orden.
function myFunctionC() {
    console.log("Estoy en C");
}

// Inicia las llamadas síncronas. La consola muestra A, B y C en ese orden.
myFunctionA();

// Programa la función para que pueda ejecutarse tras al menos 10 segundos.
// Durante la espera, JavaScript puede seguir atendiendo otros eventos.
// Cuando vence el plazo, la función queda en cola hasta que la pila esté libre.
setTimeout(function() {
    console.log("Se ha acabado el temporizador")
}, 10000);

// El onclick del botón llama a esta función cada vez que haces clic.
function capturaClick() {
    console.log("He capturado el click del botón");
}