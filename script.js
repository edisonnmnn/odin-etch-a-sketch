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


// --- DOM References ---

const btnElem = document.querySelector("button");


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

// Reset Button for new empty grid
btnElem.addEventListener("click", () => {  
    
    // Delete old grids if they exist
    const oldGrids = document.querySelectorAll(".square");
    if (oldGrids.length > 0) {
        oldGrids.forEach((square) => {
            square.remove();
        })
    }

    let squaresWidth;
    do {
        squaresWidth = parseInt(prompt("Enter the square rows and columns (max 100):"));
    } while (squaresWidth > 100 || isNaN(squaresWidth));
    
    const boxSize = getBoxPercentage(squaresWidth);

    // Setting box size in CSS
    document.documentElement.style.setProperty("--box-size", `${boxSize}%`);

    // Creating Grids
    createGrid(squaresWidth);

    // Color Hover Effect
    const grids = document.querySelectorAll(".square");
    grids.forEach((square) => {
        square.addEventListener("mouseover", () => {
            const color = randomColor();
            square.style.backgroundColor = color;
        })
    })
})