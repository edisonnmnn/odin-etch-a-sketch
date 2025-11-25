const gridSize = 960; // total size of the full grid in px


// --- Utility Functions ---

// Returns the percent of a box's width with respect to the entire grid's width
function getBoxPercentage(n) {
    return (100 / n);
}

// Returns a random RGB Value
function randomColor() {
    return "#" + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0'); 
}


// --- Functions ---

// Creating n x n Grids
function createGrid(n) {
    const grids = document.querySelector(".grids");

    const squares = n * n;
    for (let i = 0; i < squares; i++) {
        const square = document.createElement("div");
        square.classList.add('square');
        grids.appendChild(square);
    } 
}

// --- Implementation ---

// Testing user input for grids
const squaresWidthTest = prompt("Enter the square rows and columns"); 
const boxSize = getBoxPercentage(squaresWidthTest);

// Setting box size in CSS
document.documentElement.style.setProperty("--box-size", `${boxSize}%`);

// Creating Grids
createGrid(squaresWidthTest);
const grids = document.querySelectorAll(".square");


// Color Hover Effect
grids.forEach((square) => {
    square.addEventListener("mouseover", () => {
        color = randomColor();
        square.style.backgroundColor = color;
    })
})