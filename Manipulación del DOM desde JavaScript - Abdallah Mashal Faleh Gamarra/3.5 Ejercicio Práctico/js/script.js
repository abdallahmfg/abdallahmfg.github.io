// Selecciona las tres miniaturas y registra un clic en cada una.
let sourceImages = document.querySelectorAll("#images img");

sourceImages.forEach(image => {
    image.addEventListener("click", event => {
        let frameImage = document.querySelector("#frame img");

        // Copia el src de la miniatura pulsada a la imagen del marco.
        frameImage.setAttribute("src", event.target.getAttribute("src"));
    });
});

// Registra un clic en cada muestra de la paleta.
let colorBlocks = document.querySelectorAll(".colors div");

colorBlocks.forEach(block => {
    block.addEventListener("click", event => {
        // getComputedStyle lee el color de fondo que el CSS aplica a la muestra.
        let color = window.getComputedStyle(event.target).backgroundColor;

        // Usa ese mismo color en el borde del marco.
        document.getElementById("picture").style.borderColor = color;
    });
});

// La primera imagen de #zoom es el control para ampliar.
document.querySelector("#zoom img:nth-child(1)").addEventListener("click", event => {
    let img = document.querySelector("#frame img");

    // offsetWidth devuelve el ancho actual en píxeles.
    let dim = img.offsetWidth;

    // Usa el ancho actual más 50 px para ambos lados.
    img.style.width = (dim + 50) + "px";
    img.style.height = (dim + 50) + "px";
});

// La segunda imagen de #zoom es el control para reducir.
document.querySelector("#zoom img:nth-child(2)").addEventListener("click", event => {
    let img = document.querySelector("#frame img");
    let dim = img.offsetWidth;

    // Usa el ancho actual menos 50 px para ambos lados.
    img.style.width = (dim - 50) + "px";
    img.style.height = (dim - 50) + "px";
});