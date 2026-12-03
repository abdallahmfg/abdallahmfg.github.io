// Creamos un objeto persona con distintos tipos de datos
const persona = {
    nombre: "Abdallah",
    edad: 20,
    estudiante: true,
    telefono: null,

    // Array
    aficiones: [
        "Fútbol",
        "Programación",
        "Videojuegos"
    ],

    // Objeto dentro de otro objeto
    direccion: {
        ciudad: "Granada",
        pais: "España",
        codigoPostal: 18000
    }
};

// Mostramos el objeto completo en consola
console.log("Objeto persona:");
console.log(persona);

// Mostramos algunas propiedades en forma de tabla
console.table(persona);

// Mostramos el array por separado
console.table(persona.aficiones);

// Mostramos el objeto dirección
console.table(persona.direccion);


// Mostramos también algunos datos en la página
const resultado = document.getElementById("resultado");

resultado.innerHTML = `
    <p><strong>Nombre:</strong> ${persona.nombre}</p>
    <p><strong>Edad:</strong> ${persona.edad}</p>
    <p><strong>Estudiante:</strong> ${persona.estudiante}</p>
    <p><strong>Aficiones:</strong> ${persona.aficiones.join(", ")}</p>
    <p><strong>Ciudad:</strong> ${persona.direccion.ciudad}</p>
    <p><strong>País:</strong> ${persona.direccion.pais}</p>
`;