let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X"; // Human Player

function makeMove(index) {
    if (board[index] === "" && !checkWinner()) {
        board[index] = currentPlayer;
        document.getElementsByClassName("cell")[index].innerText = currentPlayer;

        if (checkWinner()) {
            setTimeout(() => alert(currentPlayer + " wins!"), 100);
        } else if (!board.includes("")) {
            setTimeout(() => alert("It's a Draw!"), 100);
        } else {
            currentPlayer = "O"; // AI's turn
            setTimeout(AIMove, 500);
        }
    }
}

// AI ka move Minimax Algorithm ka use kar ke
function AIMove() {
    let bestMove = getBestMove();
    board[bestMove] = "O";
    document.getElementsByClassName("cell")[bestMove].innerText = "O";

    if (checkWinner()) {
        setTimeout(() => alert("AI (O) wins!"), 100);
    } else if (!board.includes("")) {
        setTimeout(() => alert("It's a Draw!"), 100);
    } else {
        currentPlayer = "X"; // Human ka turn
    }
}

// Minimax Algorithm AI ka best move find karne ke liye
function getBestMove() {
    let bestScore = -Infinity;
    let move;
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";
            let score = minimax(board, 0, false);
            board[i] = "";
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
}

// Minimax Algorithm
function minimax(board, depth, isMaximizing) {
    let result = checkWinner();
    if (result === "X") return -10 + depth;
    if (result === "O") return 10 - depth;
    if (!board.includes("")) return 0; // Draw

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = "O";
                let score = minimax(board, depth + 1, false);
                board[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = "X";
                let score = minimax(board, depth + 1, true);
                board[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

// Jeetne ke combinations check karna
function checkWinner() {
    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6]
    ];

    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
            return board[a]; // Jo player jeeta wo return ho jayega
        }
    }
    return null;
}

// Game reset karne ka function
function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    document.querySelectorAll(".cell").forEach(cell => cell.innerText = "");
    currentPlayer = "X";
}
