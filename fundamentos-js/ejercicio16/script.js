// Función que convierte grados Celsius a Fahrenheit
function celsiusAFahrenheit(celsius) {

    return (celsius * 9 / 5) + 32;
}


// Obtenemos los elementos del HTML
const inputCelsius = document.getElementById("celsius");
const botonConvertir = document.getElementById("convertir");
const resultado = document.getElementById("resultado");


// Ejecutamos el código al pulsar el botón
botonConvertir.addEventListener("click", function () {

    const celsius = Number(inputCelsius.value);

    const fahrenheit = celsiusAFahrenheit(celsius);

    resultado.textContent =
        `${celsius} ºC equivalen a ${fahrenheit} ºF.`;

    console.log(
        `${celsius} ºC equivalen a ${fahrenheit} ºF.`
    );
});