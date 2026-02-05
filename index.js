// Game state
let gameState = {
    players: [
        { total: 0, current: 0, name: 'שחקן 1' },
        { total: 0, current: 0, name: 'שחקן 2' }
    ],
    currentPlayer: 0,
    gameActive: true,
    rolling: false,
    winPoint : Math.floor(Math.random() * 100) + 1
};


document.getElementById('subtitle').innerHTML = `Be the first to reach ${gameState.winPoint} points!`




// Dice faces configuration
const diceFaces = {
    1: [{ x: 50, y: 50 }],
    2: [{ x: 25, y: 25 }, { x: 75, y: 75 }],
    3: [{ x: 25, y: 25 }, { x: 50, y: 50 }, { x: 75, y: 75 }],
    4: [{ x: 25, y: 25 }, { x: 75, y: 25 }, { x: 25, y: 75 }, { x: 75, y: 75 }],
    5: [{ x: 25, y: 25 }, { x: 75, y: 25 }, { x: 50, y: 50 }, { x: 25, y: 75 }, { x: 75, y: 75 }],
    6: [{ x: 25, y: 25 }, { x: 75, y: 25 }, { x: 25, y: 50 }, { x: 75, y: 50 }, { x: 25, y: 75 }, { x: 75, y: 75 }]
};

// Update display
function updateDisplay() {
    document.getElementById('player1Total').textContent = gameState.players[0].total;
    document.getElementById('player1Current').textContent = gameState.players[0].current;
    document.getElementById('player2Total').textContent = gameState.players[1].total;
    document.getElementById('player2Current').textContent = gameState.players[1].current;
    
    // Update active player
    const player1Card = document.getElementById('player1Card');
    const player2Card = document.getElementById('player2Card');
    
    if (gameState.currentPlayer === 0) {
        player1Card.classList.add('active');
        player2Card.classList.remove('active');
        player1Card.querySelector('.current-turn').textContent = 'תורך!';
        player2Card.querySelector('.current-turn').textContent = 'המתן...';
    } else {
        player1Card.classList.remove('active');
        player2Card.classList.add('active');
        player1Card.querySelector('.current-turn').textContent = 'המתן...';
        player2Card.querySelector('.current-turn').textContent = gameState.gameMode === 'pvc' ? 'תור המחשב...' : 'תורך!';
    }
}

// Draw dice
function drawDice(number) {
    const dice = document.getElementById('dice');
    const face = dice.querySelector('.dice-face');
    
    face.innerHTML = '';
    
    const dots = diceFaces[number];
    dots.forEach(dot => {
        const dotEl = document.createElement('span');
        dotEl.className = 'dot';
        dotEl.style.left = `${dot.x}%`;
        dotEl.style.top = `${dot.y}%`;
        face.appendChild(dotEl);
    });
}
// Draw dice2
function drawDice2(number) {
    const dice2 = document.getElementById('dice2');
    const face2 = dice2.querySelector('.dice-face2');
    
    face2.innerHTML = '';
    
    const dots2 = diceFaces[number];
    dots2.forEach(dot => {
        const dotEl = document.createElement('span');
        dotEl.className = 'dot2';
        dotEl.style.left = `${dot.x}%`;
        dotEl.style.top = `${dot.y}%`;
        face2.appendChild(dotEl);
    });
}

// Roll dice with animation
async function rollDice() {
    if (!gameState.gameActive || gameState.rolling) return;
    
    gameState.rolling = true;
    const dice = document.getElementById('dice');
    dice.classList.add('rolling');
    
    // Animate random numbers
    for (let i = 0; i < 10; i++) {
        drawDice(Math.floor(Math.random() * 6) + 1);
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Final roll
    const result = Math.floor(Math.random() * 6) + 1;
    drawDice(result);
    
    dice.classList.remove('rolling');
    gameState.rolling = false;
    
    return result;
}
async function rollDice2() {
    if (!gameState.gameActive || gameState.rolling) return;
    
    gameState.rolling = true;
    const dice2 = document.getElementById('dice2');
    dice2.classList.add('rolling');
    
    // Animate random numbers
    for (let i = 0; i < 10; i++) {
        drawDice2(Math.floor(Math.random() * 6) + 1);
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Final roll
    const result = Math.floor(Math.random() * 6) + 1;
    drawDice2(result);
    
    dice2.classList.remove('rolling');
    gameState.rolling = false;
    
    return result;
}
// Roll button
document.getElementById('rollBtn').addEventListener('click', async () => {
    if (!gameState.gameActive || gameState.rolling) return;
    
    const player = gameState.players[gameState.currentPlayer];
    document.getElementById('resultMessage').textContent = '';
    
    const roll = await rollDice();
    const roll2 = await rollDice2();
    
    
    if (roll === roll2) {
        // Lost turn
        showMessage(` הטלת דאבל! איבדת את כל ניקוד התור!`, 'error');
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        player.current = 0
        switchPlayer();
    } else {
        // Add to current
        gameState.players[gameState.currentPlayer].current += roll;
        gameState.players[gameState.currentPlayer].current += roll2;
        updateDisplay();
        showMessage(` הטלת ${roll } ו  ${roll2} ביחד ${roll + roll2}!`, 'info');
           if ((player.total + player.current) >= gameState.winPoint){
            endGame()
        }
    }
});


// Hold button
document.getElementById('holdBtn').addEventListener('click', () => {
    if (!gameState.gameActive || gameState.rolling) return;
    
    const player = gameState.players[gameState.currentPlayer];
    
    if (player.current === 0) {
        showMessage('אין מה לשמור! הטל קובייה תחילה.', 'error');
        return;
    }
    
    player.total += player.current;
    player.current = 0;
    
    updateDisplay();
    
    // Check for win
    if (player.total >= gameState.winPoint) {
        endGame();
    } else {
        showMessage(` נשמר! ${player.total} נקודות סה"כ.`, 'success');
        setTimeout(() => {
            switchPlayer();
        }, 1000);
    }
});

// Switch player
async function switchPlayer() {
    gameState.currentPlayer = gameState.currentPlayer === 0  ? 1 : 0;
    updateDisplay();
    document.getElementById('resultMessage').textContent = '';
}



// End game
function endGame() {
    gameState.gameActive = false;
     const player = gameState.players[gameState.currentPlayer];
    const winnerName = gameState.currentPlayer === 0 ? 'שחקן 1' :  'שחקן 2';
    
    showMessage(` ${winnerName} ניצח עם יותר ב${(player.current + player.total) - gameState.winPoint} נקודות כי Current + Total:,`, 'success');
    
    
}


// Show message
function showMessage(text, type = 'info') {
    const messageEl = document.getElementById('resultMessage');
    messageEl.textContent = text;
    messageEl.className = `result-message ${type}`;
    messageEl.style.display = 'block';
}


