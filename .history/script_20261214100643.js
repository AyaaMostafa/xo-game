
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("game-status");

let currentPlayer = "X";
let gameActive = true;

function handleCellClick(event) {
    const cell = event.target;

    if (cell.textContent !== "" || !gameActive) {
        return;
    }

    cell.textContent = currentPlayer;
}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});
function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}
