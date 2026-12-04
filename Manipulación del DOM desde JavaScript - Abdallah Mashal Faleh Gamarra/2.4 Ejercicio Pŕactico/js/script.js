// getElementsByClassName devuelve una HTMLCollection con todos los elementos de clase "a".
// Podemos recorrerla directamente con for...of.
let imgA = document.getElementsByClassName("a");
console.log(imgA);

for (const img of imgA) {
    // Añade un borde azul de 5 px a cada imagen de clase "a".
    img.style.border = "5px solid #00F";
}

// Selecciona todos los elementos de clase "b" en otra HTMLCollection.
let imgB = document.getElementsByClassName("b");
console.log(imgB);

// Array.from convierte la colección en un array para poder usar forEach.
Array.from(imgB).forEach(element => {
    element.style.border = "5px solid black";
});

// querySelector devuelve solo el primer elemento que coincide con ".c".
let imgC = document.querySelector(".c");
console.log(imgC);

// Solo la primera imagen de clase "c" recibe el borde verde.
imgC.style.border = "5px solid #0F0";

// querySelectorAll devuelve una NodeList con todos los elementos de clase "d".
let imgD = document.querySelectorAll(".d");
console.log(imgD);

// La NodeList permite usar forEach directamente para aplicar los bordes rojos.
imgD.forEach(element => {
    element.style.border = "5px solid #F00";
});