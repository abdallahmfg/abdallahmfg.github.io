// Selecciona la imagen que ocupa la tercera posición entre los hijos de la galería.
let hiddenImg = document.querySelector("img:nth-child(3)");

// Oculta la imagen y libera su espacio en la galería.
// La imagen sigue existiendo en el DOM y conserva su posición entre los hijos.
hiddenImg.style.display = "none";

// Selecciona todas las imágenes de la página, incluida la que acabamos de ocultar.
let images = document.querySelectorAll("img");

// Añade a cada imagen las clases que definen el borde y la altura en el CSS.
images.forEach(imagen => {
    imagen.classList.add("border");
    imagen.classList.add("otraAltura");
});

// Selecciona la cuarta imagen del HTML. La tercera sigue contando aunque esté oculta.
let noborderImg = document.querySelector("img:nth-child(4)");

// Quita solo la clase del borde. La imagen conserva la altura de 200 px.
noborderImg.classList.remove("border");