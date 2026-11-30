git push -u origin mainconst rows = 6;
const columns = 3;

let board = [];
let currentPlayer = 1;
let gameOver = false;

const gameBoard = document.getElementById("game-board");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

const fruits = {
    1: "🍇",
    2: "🥭"
};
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
function drawBoard() {

    gameBoard.innerHTML = "";

    for (let row = 0; row < rows; row++) {

        for (let col = 0; col < columns; col++) {

            const cell = document.createElement("div");

            cell.classList.add("cell");
            cell.dataset.col = col;

            if (board[row][col] !== 0) {
                cell.textContent = fruits[board[row][col]];
            }

            gameBoard.appendChild(cell);
        }
    }
function dropFruit(col) {

    if (gameOver) {
        return;
    }

    for (let row = rows - 1; row >= 0; row--) {

        if (board[row][col] === 0) {

            board[row][col] = currentPlayer;

            drawBoard();

            if (checkWinner(row, col)) {

                message.textContent =
                    "Player " + currentPlayer + " Wins! 🏆";

                gameOver = true;
                return;
            }

            if (checkDraw()) {

                message.textContent = "It's a Draw! 🤝";
                gameOver = true;
                return;
            }

            currentPlayer = currentPlayer === 1 ? 2 : 1;

            message.textContent =
                "Player " + currentPlayer + "'s Turn " +
                fruits[currentPlayer];

            return;
        }
    }
function checkWinner(row, col) {

    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
    ];

    for (let direction of directions) {

        let count = 1;

        let rowChange = direction[0];
        let colChange = direction[1];
        for (let i = 1; i < 3; i++) {

            let r = row + rowChange * i;
            let c = col + colChange * i;

            if (
                r < 0 || r >= rows ||
                c < 0 || c >= columns ||
                board[r][c] !== currentPlayer
            ) {
                break;
            }

            count++;
        }
        for (let i = 1; i < 3; i++) {

            let r = row - rowChange * i;
            let c = col - colChange * i;

            if (
                r < 0 || r >= rows ||
                c < 0 || c >= columns ||
                board[r][c] !== currentPlayer
            ) {
                break;
            }

            count++;
        }

        if (count >= 3) {
            return true;
        }
    }

    return false;
}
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
gameBoard.addEventListener("click", function(event) {

    const cell = event.target.closest(".cell");

    if (cell) {

        const col = Number(cell.dataset.col);

        dropFruit(col);
    }
});
restartButton.addEventListener("click", function() {

    currentPlayer = 1;
    gameOver = false;

    message.textContent = "Player 1's Turn 🍇";

    createBoard();
});
createBoard();
