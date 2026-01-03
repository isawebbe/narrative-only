// Game State
const gameState = {
    currentRound: 1,
    redemptionRate: 50,
    inNarrative: true,
    maxRounds: 38,
    gameOver: false,
    previousChoice: null,
    score: 0,
    maxScore: 100
};

// DOM Elements
const titleScreen = document.getElementById('title-screen');
const narrativeScreen = document.getElementById('narrative-screen');
const gameScreen = document.getElementById('game-screen');
const startBtn = document.getElementById('start-btn');
const nextNarrativeBtn = document.getElementById('next-narrative');
const narrativeText = document.getElementById('narrative-text');
const gameText = document.getElementById('game-text');
const optionsContainer = document.getElementById('options-container');
const redemptionRateDisplay = document.getElementById('redemption-rate');
const roundDisplay = document.getElementById('round-display');

// Event Listeners
startBtn.addEventListener('click', startGame);
nextNarrativeBtn.addEventListener('click', showGameScreen);

// Initialize the game
function initGame() {
    gameState.currentRound = 1;
    gameState.redemptionRate = 50;
    gameState.inNarrative = true;
    gameState.gameOver = false;
    gameState.score = 0;
    updateScoreDisplay();
    updateDisplay();
}

// Start the game
function startGame() {
    titleScreen.classList.add('hidden');
    showNarrativeScreen(1);
}

// Show narrative screen
function showNarrativeScreen(round) {
    narrativeScreen.classList.remove('hidden');
    gameScreen.classList.add('hidden');
    
    // Get the narrative text based on current round and redemption rate
    const narrative = getNarrative(round, gameState.redemptionRate, gameState.previousChoice);
    narrativeText.innerHTML = narrative;
}

// Show game screen with options
function showGameScreen() {
    narrativeScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    updateDisplay();
    
    // Clear previous options and reset container state
    optionsContainer.innerHTML = '';
    optionsContainer.classList.remove('visible');
    
    // Get options for current round and variant
    const options = getOptions(gameState.currentRound, gameState.redemptionRate, gameState.previousChoice);
    
    // Add each option to the screen with fade-in effect
    Object.entries(options).forEach(([key, text], index) => {
        addOption(key, text);
        // Add a small delay before showing each option
        setTimeout(() => {
            const option = document.getElementById(`option-${key}`);
            if (option) {
                option.classList.add('visible');
            }
        }, 100 * (index + 1)); // Stagger the animation
    });
    
    // Show the current narrative in the game screen
    const narrative = getNarrative(gameState.currentRound, gameState.redemptionRate, gameState.previousChoice);
    gameText.innerHTML = narrative;
    
    // Show the options container after a short delay
    setTimeout(() => {
        optionsContainer.classList.add('visible');
    }, 300);
}

// Add an option button
function addOption(value, text) {
    const button = document.createElement('button');
    button.id = `option-${value}`;
    button.className = 'option-btn option';
    button.textContent = text;
    button.addEventListener('click', () => selectOption(value));
    optionsContainer.appendChild(button);
}

// Handle option selection
function selectOption(option) {
    // Store the choice for the next round
    const previousChoice = gameState.previousChoice;
    gameState.previousChoice = option;
    
    // Update redemption rate based on option
    switch(option) {
        case 'A':
            gameState.redemptionRate = Math.min(100, Math.round(gameState.redemptionRate * 1.15));
            break;
        case 'B':
            gameState.redemptionRate = Math.max(0, Math.round(gameState.redemptionRate * 0.95));
            break;
        case 'C':
            gameState.redemptionRate = Math.max(0, Math.round(gameState.redemptionRate * 0.90));
            break;
        // Special options for rounds 37-38
        case 'M':
        case 'N':
            // No score change for final options
            break;
    }
    
    // Show the consequence of the choice
    const consequence = getConsequence(gameState.currentRound, option, gameState.redemptionRate, previousChoice);
    gameText.innerHTML = consequence;
    
    // Clear options and show a continue button
    optionsContainer.innerHTML = '';
    const continueBtn = document.createElement('button');
    continueBtn.className = 'btn continue-btn';
    continueBtn.textContent = 'Continue';
    continueBtn.addEventListener('click', nextRound);
    optionsContainer.appendChild(continueBtn);
    optionsContainer.classList.add('visible');
}


// Get the consequence of a choice
function getConsequence(round, choice, redemptionRate, previousChoice = null) {
    const roundData = gameContent.narratives[round];
    
    // Special handling for final rounds (rounds 37+)
    if (round >= 37 && previousChoice) {
        if (roundData[previousChoice]?.consequences?.[choice]) {
            return roundData[previousChoice].consequences[choice];
        }
    }
    
    const variant = getVariant(redemptionRate);
    
    // 1. First try to get the consequence from the current variant
    if (roundData[variant]?.consequences?.[choice]) {
        return roundData[variant].consequences[choice];
    }
    
    // 2. If not found, try to get it from any available variant
    const availableVariant = ['W', 'X', 'Y', 'Z'].find(v => 
        roundData[v]?.consequences?.[choice]
    );
    if (availableVariant) {
        return roundData[availableVariant].consequences[choice];
    }
    
    // 3. Try to get a default consequence from the round data
    if (roundData.consequences?.[choice]) {
        return roundData.consequences[choice];
    }
    
    // 4. Final fallback if no specific consequence is found
    return `You chose ${choice}. The consequences of your actions become clear...`;
}

// Get the variant based on redemption rate
function getVariant(redemptionRate) {
    if (redemptionRate >= 75) return 'W';
    if (redemptionRate >= 50) return 'X';
    if (redemptionRate >= 25) return 'Y';
    return 'Z';
}

// Get the narrative text based on current round and redemption rate
function getNarrative(round, redemptionRate, previousChoice = null) {
    const variant = getVariant(redemptionRate);
    const roundData = gameContent.narratives[round];
    let narrativeText = '';
    
    // If the variant is an object with text property, use its text
    if (roundData[variant] && typeof roundData[variant] === 'object' && roundData[variant].text) {
        narrativeText = roundData[variant].text;
    } 
    // For simple string variants
    else if (roundData[variant]) {
        narrativeText = roundData[variant];
    }
    // Default case
    else {
        narrativeText = roundData.default || `Round ${round} narrative...`;
    }
    
    // Replace newlines with <br> tags and ensure existing <br> tags are preserved
    return narrativeText.replace(/\n/g, '<br>');
}

// Move to the next round
function nextRound() {
    if (gameState.gameOver) {
        // Reset game if it's over
        initGame();
        titleScreen.classList.remove('hidden');
        return;
    }
    
    gameState.currentRound++;
    
    // Special handling for final rounds
    if (gameState.currentRound >= 37) {
        showNarrativeScreen(gameState.currentRound);
        return;
    }
    
    // Alternate between narrative and game screens
    gameState.inNarrative = !gameState.inNarrative;
    
    if (gameState.inNarrative) {
        showNarrativeScreen(gameState.currentRound);
    } else {
        showGameScreen();
    }
}

// Update the score display
function updateScoreDisplay() {
    if (redemptionRateDisplay) {
        redemptionRateDisplay.textContent = Math.round(gameState.redemptionRate);
        // Use a consistent gray color for all redemption rates
        redemptionRateDisplay.style.color = '#555555';
    }
    
    if (roundDisplay) {
        roundDisplay.textContent = gameState.currentRound;
    }
}

// Update the display with current game state
function updateDisplay() {
    updateScoreDisplay();
    // No other display updates needed
}

// Initialize the game when the page loads
window.addEventListener('DOMContentLoaded', initGame);