/* CARRES */
const squareContainer = document.querySelector(".all-square")

const squareAddBtn = document.getElementById("add-square");

squareAddBtn.addEventListener("click",() => {
    let square = document.createElement("div");
    square.classList.add("square");
    squareContainer.appendChild(square);
});

const squareDelBtn = document.getElementById("delete-square");

squareDelBtn.addEventListener("click",() => {
    squareContainer.removeChild(squareContainer.lastElementChild)
});



/* CERCLES */
const circleContainer = document.querySelector(".all-circle")

const circleAddBtn = document.getElementById("add-circle");

circleAddBtn.addEventListener("click",() => {
    let circle = document.createElement("div");
    circle.classList.add("circle");
    circleContainer.appendChild(circle);
});

const circleDelBtn = document.getElementById("delete-circle");

circleDelBtn.addEventListener("click",() => {
    circleContainer.removeChild(circleContainer.lastElementChild)
});


/* TRIANGLES */
const triangleContainer = document.querySelector(".all-triangle")

const triangleAddBtn = document.getElementById("add-triangle");

triangleAddBtn.addEventListener("click",() => {
    let triangle = document.createElement("div");
    triangle.classList.add("triangle");
    triangleContainer.appendChild(triangle);
});

const triangleDelBtn = document.getElementById("delete-triangle");

triangleDelBtn.addEventListener("click",() => {
    triangleContainer.removeChild(triangleContainer.lastElementChild)
});