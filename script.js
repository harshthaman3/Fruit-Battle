// Set the number of rows and columns
const rows = 6;
const columns = 3;

// Game variables
let board = [];
let currentPlayer = 1;
let gameOver = false;
let isAnimating = false;

// Get HTML elements
const gameBoard = document.getElementById("game-board");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

// Fruit symbols for both players
const fruits = {
    1: "🍇",
    2: "🥭"
};

// Create an empty game board
function createBoard() {
    board = [];

    for (let row = 0; row < rows; row++) {
        board[row] = [];

        for (let col = 0; col < columns; col++) {
            board[row][col] = 0;
        }
    }

    drawBoard();
}

// Display the game board
function drawBoard() {
    gameBoard.innerHTML = "";

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
            const cell = document.createElement("div");

            cell.classList.add("cell");
            cell.dataset.col = col;

            // Display a fruit if the cell is occupied
            if (board[row][col] !== 0) {
                cell.textContent = fruits[board[row][col]];
            }

            gameBoard.appendChild(cell);
        }
    }
}

// Drop a fruit into the selected column
function dropFruit(col) {
    // Do not allow moves after the game ends or during animation
    if (gameOver || isAnimating) {
        return;
    }

    // Find the lowest empty position in the selected column
    let targetRow = -1;

    for (let row = rows - 1; row >= 0; row--) {
        if (board[row][col] === 0) {
            targetRow = row;
            break;
        }
    }

    // Stop if the selected column is full
    if (targetRow === -1) {
        message.textContent = "This column is full! Choose another.";
        return;
    }

    isAnimating = true;

    // Find the cell where the fruit will land
    const cellIndex = targetRow * columns + col;
    const targetCell = gameBoard.children[cellIndex];

    // Create the falling fruit
    const fruit = document.createElement("span");
    fruit.textContent = fruits[currentPlayer];
    fruit.classList.add("fruit", "falling");

    // Set the falling distance based on the board height
    fruit.style.setProperty(
        "--drop-distance",
        `-${gameBoard.clientHeight}px`
    );

    targetCell.appendChild(fruit);

    // Finish the move after the animation
    fruit.addEventListener("animationend", function() {
        board[targetRow][col] = currentPlayer;

        isAnimating = false;
        drawBoard();

        // Check if the current player has won
        if (checkWinner(targetRow, col)) {
            message.textContent =
                "Player " + currentPlayer + " Wins! " + fruits[currentPlayer] + " 🏆";

            gameOver = true;
            return;
        }

        // Check if the game is a draw
        if (checkDraw()) {
            message.textContent = "It's a Draw! 🤝";
            gameOver = true;
            return;
        }

        // Change to the other player's turn
        currentPlayer = currentPlayer === 1 ? 2 : 1;

        message.textContent =
            "Player " + currentPlayer + "'s Turn " + fruits[currentPlayer];
    }, { once: true });
}

// Check for three matching fruits in a row
function checkWinner(row, col) {
    // Check horizontal, vertical and both diagonal directions
    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
    ];

    for (let direction of directions) {
        let count = 1;

        const rowChange = direction[0];
        const colChange = direction[1];

        // Check in the forward direction
        for (let i = 1; i < 3; i++) {
            const r = row + rowChange * i;
            const c = col + colChange * i;

            if (
                r < 0 || r >= rows ||
                c < 0 || c >= columns ||
                board[r][c] !== currentPlayer
            ) {
                break;
            }

            count++;
        }

        // Check in the opposite direction
        for (let i = 1; i < 3; i++) {
            const r = row - rowChange * i;
            const c = col - colChange * i;

            if (
                r < 0 || r >= rows ||
                c < 0 || c >= columns ||
                board[r][c] !== currentPlayer
            ) {
                break;
            }

            count++;
        }

        // Three matching fruits means the player wins
        if (count >= 3) {
            return true;
        }
    }

    return false;
}

// Check whether all cells are filled
function checkDraw() {
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
            if (board[row][col] === 0) {
                return false;
            }
        }
    }

    return true;
}

// Handle clicks on the game board
gameBoard.addEventListener("click", function(event) {
    const cell = event.target.closest(".cell");

    if (cell) {
        const col = Number(cell.dataset.col);
        dropFruit(col);
    }
});

// Restart the game without refreshing the page
restartButton.addEventListener("click", function() {
    currentPlayer = 1;
    gameOver = false;
    isAnimating = false;

    message.textContent = "Player 1's Turn 🍇";

    createBoard();
});

// Start a new game when the page loads
createBoard();