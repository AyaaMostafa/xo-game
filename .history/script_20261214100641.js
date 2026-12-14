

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
