const gridSize = 960; // total size of the full grid in px


// Functions

// Returns the percent of a box's width with respect to the entire grid's width
function getBoxSize(n) {
    return (100 / n);
}

// Creating n x n Grids
function createGrid(boxSize) {
    const grids = document.querySelector(".grids");

    for (let i = 0; i < 256; i++) {
        const square = document.createElement("div");
        square.textContent = boxSize; // Content = boxSize for Test purposes
        grids.appendChild(square);
    } 
}

// Testing user input for grids
const squaresWidthTest = prompt("Enter the square rows and columns");
boxSize = getBoxSize(squaresWidthTest);
createGrid(boxSize);

// Setting box size in CSS
document.documentElement.style.setProperty("--box-size", `${boxSize}%`);