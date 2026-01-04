// Game state
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, Draw: 0 };

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// DOM elements
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const newGameBtn = document.getElementById('newGameBtn');
const scoreXDisplay = document.getElementById('scoreX');
const scoreODisplay = document.getElementById('scoreO');
const scoreDrawDisplay = document.getElementById('scoreDraw');
const historyList = document.getElementById('historyList');

// Initialize game
function init() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    resetBtn.addEventListener('click', resetGame);
    newGameBtn.addEventListener('click', newGame);
    loadGameHistory();
}

// Handle cell click
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (board[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    updateCell(clickedCell, clickedCellIndex);
    checkResult();
}

// Update cell
function updateCell(cell, index) {
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    cell.classList.add('disabled');
}

// Check game result
function checkResult() {
    let roundWon = false;
    let winningCombination = null;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] === '' || board[b] === '' || board[c] === '') {
            continue;
        }
        if (board[a] === board[b] && board[b] === board[c]) {
            roundWon = true;
            winningCombination = [a, b, c];
            break;
        }
    }

    if (roundWon) {
        statusDisplay.textContent = `Player ${currentPlayer} Wins! 🎉`;
        gameActive = false;
        highlightWinningCells(winningCombination);
        scores[currentPlayer]++;
        updateScoreDisplay();
        sendResultToServer(`Player ${currentPlayer} wins`);
        return;
    }

    // Check for draw
    if (!board.includes('')) {
        statusDisplay.textContent = "It's a Draw! 🤝";
        gameActive = false;
        scores.Draw++;
        updateScoreDisplay();
        sendResultToServer('Draw');
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
}

// Highlight winning cells
function highlightWinningCells(combination) {
    combination.forEach(index => {
        cells[index].classList.add('winning');
    });
}

// Update score display
function updateScoreDisplay() {
    scoreXDisplay.textContent = scores.X;
    scoreODisplay.textContent = scores.O;
    scoreDrawDisplay.textContent = scores.Draw;
}

// Reset game (keep scores)
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    statusDisplay.textContent = "Player X's Turn";

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'disabled', 'winning');
    });
}

// New game (reset everything)
function newGame() {
    resetGame();
    scores = { X: 0, O: 0, Draw: 0 };
    updateScoreDisplay();
}

// Send result to server
async function sendResultToServer(result) {
    try {
        const response = await fetch('save_game.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `result=${encodeURIComponent(result)}`
        });

        const data = await response.json();
        
        if (data.success) {
            console.log('Game result saved successfully');
            loadGameHistory();
        } else {
            console.error('Failed to save game result:', data.error);
        }
    } catch (error) {
        console.error('Error sending result to server:', error);
    }
}

// Load game history
async function loadGameHistory() {
    try {
        const response = await fetch('get_history.php');
        const data = await response.json();

        if (data.success) {
            displayGameHistory(data.games);
        } else {
            historyList.innerHTML = '<p>No games played yet.</p>';
        }
    } catch (error) {
        console.error('Error loading game history:', error);
        historyList.innerHTML = '<p>Error loading history.</p>';
    }
}

// Display game history
function displayGameHistory(games) {
    if (games.length === 0) {
        historyList.innerHTML = '<p>No games played yet.</p>';
        return;
    }

    let historyHTML = '';
    games.forEach(game => {
        let className = 'history-item ';
        if (game.result.includes('X wins')) {
            className += 'win-x';
        } else if (game.result.includes('O wins')) {
            className += 'win-o';
        } else {
            className += 'draw';
        }

        historyHTML += `
            <div class="${className}">
                <strong>${game.result}</strong>
                <small>${formatDate(game.played_at)}</small>
            </div>
        `;
    });

    historyList.innerHTML = historyHTML;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Initialize the game when page loads
init();
