// Tic Tac Toe Game - M4 UI Polish

// Game state
let board = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };
let gameMode = 'human'; // 'human' or 'ai'

// Initialize game
document.addEventListener('DOMContentLoaded', function() {
    loadGameState();
    renderBoard();
    setupEventListeners();
    updateStatus();
});

// Setup event listeners
function setupEventListeners() {
    document.getElementById('reset-btn').addEventListener('click', resetGame);
    document.getElementById('clear-scores-btn').addEventListener('click', clearScores);
    document.getElementById('mode-btn').addEventListener('click', toggleMode);
}

// Render 3x3 grid
function renderBoard() {
    const boardElement = document.getElementById('board');
    boardElement.innerHTML = '';
    
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('button');
        cell.id = `cell-${i}`;
        cell.className = 'cell';
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-label', `Row ${Math.floor(i / 3) + 1}, Col ${(i % 3) + 1} — ${board[i] || 'empty'}`);
        cell.setAttribute('tabindex', '0');
        cell.textContent = board[i];
        
        // Disable if game is over or cell is occupied
        if (!gameActive || board[i]) {
            cell.disabled = true;
        }
        
        // Add click handler
        cell.addEventListener('click', () => handleCellClick(i));
        
        // Add keyboard handler
        cell.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCellClick(i);
            }
        });
        
        boardElement.appendChild(cell);
    }
}

// Handle cell click
function handleCellClick(index) {
    if (!gameActive || board[index]) return;
    
    // Place mark
    board[index] = currentPlayer;
    
    // Update cell display
    const cell = document.getElementById(`cell-${index}`);
    cell.textContent = currentPlayer;
    cell.setAttribute('aria-label', `Row ${Math.floor(index / 3) + 1}, Col ${(index % 3) + 1} — ${currentPlayer}`);
    cell.disabled = true;
    
    // Check for win or draw
    const result = checkGameState();
    if (result.winner) {
        gameActive = false;
        highlightWinningLine(result.winningLine);
        updateStatus(`${result.winner} wins!`);
        updateScores(result.winner);
    } else if (result.draw) {
        gameActive = false;
        updateStatus("Draw!");
        updateScores('draw');
    } else {
        // Toggle turn
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateStatus(`Your move: ${currentPlayer}`);
        
        // If AI mode and it's AI's turn, make AI move
        if (gameMode === 'ai' && currentPlayer === 'O') {
            setTimeout(makeAIMove, 150); // Small delay for natural feel
        }
    }
    
    // Re-render to update disabled states
    renderBoard();
}

// Check game state (win/draw)
function checkGameState() {
    const winningLines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6] // Diagonals
    ];
    
    // Check for win
    for (let line of winningLines) {
        const [a, b, c] = line;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { winner: board[a], winningLine: line };
        }
    }
    
    // Check for draw
    if (board.every(cell => cell !== '')) {
        return { draw: true };
    }
    
    return { continue: true };
}

// Highlight winning line
function highlightWinningLine(winningLine) {
    winningLine.forEach(index => {
        const cell = document.getElementById(`cell-${index}`);
        cell.classList.add('win');
    });
}

// Update status text
function updateStatus(message) {
    document.getElementById('status').textContent = message;
}

// Update scores
function updateScores(winner) {
    if (winner === 'draw') {
        scores.draw++;
    } else {
        scores[winner]++;
    }
    document.getElementById('score-x').textContent = scores.X;
    document.getElementById('score-o').textContent = scores.O;
    document.getElementById('score-draw').textContent = scores.draw;
    saveGameState();
}

// Reset game
function resetGame() {
    board = Array(9).fill('');
    currentPlayer = 'X';
    gameActive = true;
    renderBoard();
    updateStatus(`Your move: ${currentPlayer}`);
}

// Clear scores
function clearScores() {
    scores = { X: 0, O: 0, draw: 0 };
    document.getElementById('score-x').textContent = '0';
    document.getElementById('score-o').textContent = '0';
    document.getElementById('score-draw').textContent = '0';
    saveGameState();
}

// Toggle game mode
function toggleMode() {
    gameMode = gameMode === 'human' ? 'ai' : 'human';
    const modeBtn = document.getElementById('mode-btn');
    modeBtn.textContent = gameMode === 'human' ? 'Two players' : 'Play vs AI (O)';
    saveGameState();
    resetGame();
}

// Make AI move
function makeAIMove() {
    if (!gameActive) return;
    
    updateStatus('AI is thinking...');
    
    // Get best move using minimax
    const bestMove = getBestMove(board, 'O');
    
    // Make the move
    board[bestMove] = 'O';
    
    // Update cell display
    const cell = document.getElementById(`cell-${bestMove}`);
    cell.textContent = 'O';
    cell.setAttribute('aria-label', `Row ${Math.floor(bestMove / 3) + 1}, Col ${(bestMove % 3) + 1} — O`);
    cell.disabled = true;
    
    // Check for win or draw
    const result = checkGameState();
    if (result.winner) {
        gameActive = false;
        highlightWinningLine(result.winningLine);
        updateStatus(`${result.winner} wins!`);
        updateScores(result.winner);
    } else if (result.draw) {
        gameActive = false;
        updateStatus("Draw!");
        updateScores('draw');
    } else {
        // Toggle turn back to human
        currentPlayer = 'X';
        updateStatus(`Your move: ${currentPlayer}`);
    }
    
    // Re-render to update disabled states
    renderBoard();
}

// Minimax algorithm with alpha-beta pruning
function minimax(board, depth, isMaximizing, alpha, beta) {
    const result = checkGameState();
    
    if (result.winner === 'O') return 10 - depth;
    if (result.winner === 'X') return depth - 10;
    if (result.draw) return 0;
    
    if (isMaximizing) {
        let maxEval = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'O';
                const eval = minimax(board, depth + 1, false, alpha, beta);
                board[i] = '';
                maxEval = Math.max(maxEval, eval);
                alpha = Math.max(alpha, eval);
                if (beta <= alpha) break;
            }
        }
        return maxEval;
    } else {
        let minEval = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'X';
                const eval = minimax(board, depth + 1, true, alpha, beta);
                board[i] = '';
                minEval = Math.min(minEval, eval);
                beta = Math.min(beta, eval);
                if (beta <= alpha) break;
            }
        }
        return minEval;
    }
}

// Get best move for AI
function getBestMove(board, player) {
    const emptyCells = [];
    for (let i = 0; i < 9; i++) {
        if (board[i] === '') emptyCells.push(i);
    }
    
    if (emptyCells.length === 0) return -1;
    
    let bestMove = -1;
    let bestScore = player === 'O' ? -Infinity : Infinity;
    
    // Prefer center and corners for tie-breaking
    const preferredMoves = [4, 0, 2, 6, 8, 1, 3, 5, 7];
    
    for (let move of preferredMoves) {
        if (board[move] === '') {
            board[move] = player;
            const score = minimax(board, 0, player === 'X', -Infinity, Infinity);
            board[move] = '';
            
            if (player === 'O' && score > bestScore) {
                bestScore = score;
                bestMove = move;
            } else if (player === 'X' && score < bestScore) {
                bestScore = score;
                bestMove = move;
            }
        }
    }
    
    return bestMove;
}

// Save game state to localStorage
function saveGameState() {
    const gameState = {
        scores: scores,
        gameMode: gameMode
    };
    localStorage.setItem('ticTacToeState', JSON.stringify(gameState));
}

// Load game state from localStorage
function loadGameState() {
    const savedState = localStorage.getItem('ticTacToeState');
    if (savedState) {
        try {
            const gameState = JSON.parse(savedState);
            scores = gameState.scores || { X: 0, O: 0, draw: 0 };
            gameMode = gameState.gameMode || 'human';
            
            // Update UI
            document.getElementById('score-x').textContent = scores.X;
            document.getElementById('score-o').textContent = scores.O;
            document.getElementById('score-draw').textContent = scores.draw;
            
            const modeBtn = document.getElementById('mode-btn');
            modeBtn.textContent = gameMode === 'human' ? 'Two players' : 'Play vs AI (O)';
        } catch (error) {
            console.error('Error loading game state:', error);
        }
    }
}
