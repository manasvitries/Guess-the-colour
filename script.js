
let colors = [];
let pickedColor;
let score = 0;

let squares = document.querySelectorAll(".square");
let colorDisplay = document.querySelector("#colorDisplay");
let message = document.querySelector("#message");
let resetButton = document.querySelector("#reset");
let scoreDisplay = document.querySelector("#score");
let gameOver = false;

// Generate random RGB colour
function randomColor() {
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);

    return "rgb(" + red + ", " + green + ", " + blue + ")";
}


// Generate six random colours
function generateColors() {
    let arr = [];

    for (let i = 0; i < 6; i++) {
        arr.push(randomColor());
    }

    return arr;
}


// Start a new round
function resetGame() {
    gameOver = false;
    colors = generateColors();

    // Select one random colour as the answer
    pickedColor = colors[Math.floor(Math.random() * 6)];

    colorDisplay.textContent = pickedColor;

    message.textContent = "";

    resetButton.textContent = "NEW COLOURS!";



    // Apply colours to squares
    squares.forEach(function(square, index) {
        square.style.display = "block";
        square.style.backgroundColor = colors[index];
    });
}

// Check player's answer
squares.forEach(function(square) {

    square.addEventListener("click", function() {

        // Stop clicking after the round ends
        if (gameOver) {
            return;
        }

        let clickedColor = this.style.backgroundColor;

        if (clickedColor === pickedColor) {

            message.textContent = "CORRECT!";

            score += 10;

            scoreDisplay.textContent = "Score: " + score;

        } else {

            message.textContent = "WRONG! The correct colour was " + pickedColor;

        }

        // End the current round
        gameOver = true;

        // Reveal the correct answer in all squares
        squares.forEach(function(sq) {
            sq.style.backgroundColor = pickedColor;
            sq.style.display = "block";
        });

        resetButton.textContent = "PLAY AGAIN!";

    });

});

// Reset button
resetButton.addEventListener("click", resetGame);

// Start game immediately
resetGame();
