// Game State
let gameState = {
    playerName: '',
    currentMode: '',
    currentQuestion: 0,
    score: 0,
    totalScore: 0,
    challengesWon: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    timeLeft: 30,
    timerInterval: null,
    questions: [],
    startTime: null,
    responseTimes: [],
    memoryCards: [],
    flippedCards: [],
    matchedPairs: 0
};

// Question Banks
const questionBanks = {
    math: [
        { question: "What is 15 × 8?", answers: ["120", "125", "115", "130"], correct: 0 },
        { question: "What is 144 ÷ 12?", answers: ["11", "12", "13", "14"], correct: 1 },
        { question: "What is 25% of 200?", answers: ["25", "50", "75", "100"], correct: 1 },
        { question: "Solve: 3² + 4²", answers: ["25", "49", "36", "50"], correct: 0 },
        { question: "What is √81?", answers: ["7", "8", "9", "10"], correct: 2 },
        { question: "If x + 7 = 15, what is x?", answers: ["6", "7", "8", "9"], correct: 2 },
        { question: "What is 20% of 150?", answers: ["20", "25", "30", "35"], correct: 2 },
        { question: "Solve: 100 - 37", answers: ["63", "64", "73", "74"], correct: 0 },
        { question: "What is 7 × 9?", answers: ["56", "63", "72", "81"], correct: 1 },
        { question: "What is 2³?", answers: ["6", "8", "9", "16"], correct: 1 }
    ],
    logic: [
        { question: "If all roses are flowers and some flowers fade quickly, can we conclude that some roses fade quickly?", answers: ["Yes", "No", "Cannot be determined", "Sometimes"], correct: 2 },
        { question: "What comes next: 2, 4, 8, 16, __?", answers: ["24", "28", "32", "36"], correct: 2 },
        { question: "Complete the pattern: O, T, T, F, F, S, S, __?", answers: ["T", "E", "N", "M"], correct: 1 },
        { question: "If CAT = 3120, what does DOG equal?", answers: ["4157", "4158", "4147", "4057"], correct: 2 },
        { question: "Which number doesn't belong: 2, 3, 6, 7, 8, 14, 15?", answers: ["8", "6", "14", "15"], correct: 0 },
        { question: "What's the next number: 1, 1, 2, 3, 5, 8, __?", answers: ["11", "12", "13", "14"], correct: 2 },
        { question: "If 5 cats catch 5 mice in 5 minutes, how long for 100 cats to catch 100 mice?", answers: ["5 minutes", "20 minutes", "100 minutes", "500 minutes"], correct: 0 },
        { question: "Complete: J, F, M, A, M, J, J, __?", answers: ["A", "S", "O", "N"], correct: 0 },
        { question: "If you rearrange 'CIFAIPC', you get:", answers: ["PACIFIC", "TRAFFIC", "SPECIFIC", "TERRIFIC"], correct: 0 },
        { question: "What's the odd one out: Circle, Square, Triangle, Rectangle, Pentagon?", answers: ["Circle", "Square", "Pentagon", "Triangle"], correct: 0 }
    ],
    word: [
        { question: "What's a synonym for 'HAPPY'?", answers: ["Sad", "Joyful", "Angry", "Tired"], correct: 1 },
        { question: "Complete the word: BEA _ _ IFUL", answers: ["UT", "TU", "TO", "OT"], correct: 0 },
        { question: "Which word is spelled correctly?", answers: ["Accomodate", "Accommodate", "Acomodate", "Acommodate"], correct: 1 },
        { question: "Antonym of 'DIFFICULT':", answers: ["Hard", "Easy", "Complex", "Tough"], correct: 1 },
        { question: "Rearrange: LBANLOO", answers: ["BALLOON", "BALLONO", "BALONOL", "BOLLAON"], correct: 0 },
        { question: "Which is a noun?", answers: ["Running", "Beautiful", "Happiness", "Quickly"], correct: 2 },
        { question: "Plural of 'CHILD':", answers: ["Childs", "Children", "Childes", "Childrens"], correct: 1 },
        { question: "Complete the idiom: 'Break the __'", answers: ["Ice", "Glass", "Rules", "Promise"], correct: 0 },
        { question: "What's a homophone of 'KNIGHT'?", answers: ["Night", "Knit", "Knife", "Kite"], correct: 0 },
        { question: "Which prefix means 'against'?", answers: ["Pre-", "Pro-", "Anti-", "Post-"], correct: 2 }
    ],
    trivia: [
        { question: "What is the capital of France?", answers: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
        { question: "How many continents are there?", answers: ["5", "6", "7", "8"], correct: 2 },
        { question: "What is the largest planet in our solar system?", answers: ["Mars", "Saturn", "Jupiter", "Neptune"], correct: 2 },
        { question: "Who painted the Mona Lisa?", answers: ["Picasso", "Van Gogh", "Da Vinci", "Michelangelo"], correct: 2 },
        { question: "What is H2O commonly known as?", answers: ["Air", "Water", "Oxygen", "Hydrogen"], correct: 1 },
        { question: "How many sides does a hexagon have?", answers: ["5", "6", "7", "8"], correct: 1 },
        { question: "What is the smallest prime number?", answers: ["0", "1", "2", "3"], correct: 2 },
        { question: "Which ocean is the largest?", answers: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
        { question: "How many days are in a leap year?", answers: ["365", "366", "367", "364"], correct: 1 },
        { question: "What is the speed of light approximately?", answers: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "200,000 km/s"], correct: 0 }
    ]
};

// Memory game emojis
const memoryEmojis = ['🎮', '🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🎹', '⚽', '🏀', '🎾', '🎱', '🎳', '🎺', '🎻', '🥁'];

// Start Game
function startGame() {
    const nameInput = document.getElementById('playerName');
    if (!nameInput.value.trim()) {
        alert('Please enter your name!');
        return;
    }
    
    gameState.playerName = nameInput.value.trim();
    document.getElementById('displayName').textContent = gameState.playerName;
    document.getElementById('totalScore').textContent = gameState.totalScore;
    document.getElementById('challengesWon').textContent = gameState.challengesWon;
    
    showScreen('menuScreen');
    createParticles('🎉', 20);
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Select Game Mode
function selectMode(mode) {
    gameState.currentMode = mode;
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.correctAnswers = 0;
    gameState.wrongAnswers = 0;
    gameState.responseTimes = [];
    
    // Set mode title
    const modeTitles = {
        math: '🧮 Math Master',
        logic: '🧩 Logic Puzzles',
        word: '🔤 Word Wizard',
        memory: '🎯 Memory Match',
        trivia: '🌍 Trivia Quest',
        speed: '⚡ Speed Round'
    };
    
    document.getElementById('currentMode').textContent = modeTitles[mode];
    
    // Load questions
    if (mode === 'memory') {
        startMemoryGame();
    } else if (mode === 'speed') {
        loadSpeedRound();
    } else {
        loadQuestions(mode);
    }
    
    showScreen('gameScreen');
}

// Load Questions
function loadQuestions(mode) {
    gameState.questions = [...questionBanks[mode]].sort(() => Math.random() - 0.5);
    document.getElementById('totalQuestions').textContent = gameState.questions.length;
    document.getElementById('memoryGame').classList.add('hidden');
    document.getElementById('answersContainer').classList.remove('hidden');
    loadQuestion();
}

// Load Speed Round (mix of all question types)
function loadSpeedRound() {
    const allQuestions = [
        ...questionBanks.math,
        ...questionBanks.logic,
        ...questionBanks.word,
        ...questionBanks.trivia
    ];
    gameState.questions = allQuestions.sort(() => Math.random() - 0.5).slice(0, 15);
    document.getElementById('totalQuestions').textContent = gameState.questions.length;
    document.getElementById('memoryGame').classList.add('hidden');
    document.getElementById('answersContainer').classList.remove('hidden');
    gameState.timeLeft = 15; // Faster time for speed round
    loadQuestion();
}

// Load Question
function loadQuestion() {
    if (gameState.currentQuestion >= gameState.questions.length) {
        endGame();
        return;
    }
    
    const question = gameState.questions[gameState.currentQuestion];
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('currentQuestion').textContent = gameState.currentQuestion + 1;
    document.getElementById('currentScore').textContent = gameState.score;
    
    // Update progress bar
    const progress = ((gameState.currentQuestion) / gameState.questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Load answers
    const container = document.getElementById('answersContainer');
    container.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index);
        container.appendChild(btn);
    });
    
    // Start timer
    startTimer();
    gameState.startTime = Date.now();
}

// Timer
function startTimer() {
    clearInterval(gameState.timerInterval);
    gameState.timeLeft = gameState.currentMode === 'speed' ? 15 : 30;
    updateTimerDisplay();
    
    gameState.timerInterval = setInterval(() => {
        gameState.timeLeft--;
        updateTimerDisplay();
        
        if (gameState.timeLeft <= 10) {
            document.getElementById('timer').classList.add('warning');
        }
        
        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timerInterval);
            showFeedback(false, "Time's Up! ⏰");
            setTimeout(() => {
                gameState.wrongAnswers++;
                nextQuestion();
            }, 1500);
        }
    }, 1000);
}

function updateTimerDisplay() {
    document.getElementById('timer').textContent = `⏱️ ${gameState.timeLeft}s`;
}

// Check Answer
function checkAnswer(selectedIndex) {
    clearInterval(gameState.timerInterval);
    const question = gameState.questions[gameState.currentQuestion];
    const isCorrect = selectedIndex === question.correct;
    
    // Calculate response time
    const responseTime = (Date.now() - gameState.startTime) / 1000;
    gameState.responseTimes.push(responseTime);
    
    // Update buttons
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            btn.classList.add('wrong');
        }
    });
    
    // Update stats and score
    if (isCorrect) {
        gameState.correctAnswers++;
        const timeBonus = Math.floor(gameState.timeLeft * 10);
        const pointsEarned = 100 + timeBonus;
        gameState.score += pointsEarned;
        showFeedback(true, `Correct! +${pointsEarned} points! 🎉`);
        createParticles('⭐', 10);
    } else {
        gameState.wrongAnswers++;
        showFeedback(false, `Incorrect! The answer was: ${question.answers[question.correct]}`);
    }
    
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

// Next Question
function nextQuestion() {
    hideFeedback();
    document.getElementById('timer').classList.remove('warning');
    gameState.currentQuestion++;
    loadQuestion();
}

// Show Feedback
function showFeedback(isCorrect, message) {
    const feedback = document.getElementById('feedbackContainer');
    const icon = feedback.querySelector('.feedback-icon');
    const text = feedback.querySelector('.feedback-text');
    
    icon.textContent = isCorrect ? '✅' : '❌';
    text.textContent = message;
    feedback.classList.remove('hidden');
}

function hideFeedback() {
    document.getElementById('feedbackContainer').classList.add('hidden');
}

// Memory Game
function startMemoryGame() {
    gameState.matchedPairs = 0;
    gameState.flippedCards = [];
    
    // Create card pairs
    const selectedEmojis = memoryEmojis.sort(() => Math.random() - 0.5).slice(0, 8);
    gameState.memoryCards = [...selectedEmojis, ...selectedEmojis].sort(() => Math.random() - 0.5);
    
    document.getElementById('answersContainer').classList.add('hidden');
    document.getElementById('questionText').textContent = 'Match all the pairs!';
    document.getElementById('totalQuestions').textContent = '8';
    document.getElementById('currentQuestion').textContent = '0';
    
    const memoryGame = document.getElementById('memoryGame');
    memoryGame.classList.remove('hidden');
    memoryGame.innerHTML = '';
    
    gameState.memoryCards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.index = index;
        card.dataset.emoji = emoji;
        card.textContent = '?';
        card.onclick = () => flipCard(card);
        memoryGame.appendChild(card);
    });
    
    startTimer();
    gameState.startTime = Date.now();
}

function flipCard(card) {
    if (card.classList.contains('flipped') || card.classList.contains('matched') || gameState.flippedCards.length >= 2) {
        return;
    }
    
    card.classList.add('flipped');
    card.textContent = card.dataset.emoji;
    gameState.flippedCards.push(card);
    
    if (gameState.flippedCards.length === 2) {
        setTimeout(checkMatch, 500);
    }
}

function checkMatch() {
    const [card1, card2] = gameState.flippedCards;
    
    if (card1.dataset.emoji === card2.dataset.emoji) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        gameState.matchedPairs++;
        gameState.score += 200;
        
        document.getElementById('currentQuestion').textContent = gameState.matchedPairs;
        document.getElementById('currentScore').textContent = gameState.score;
        
        createParticles('⭐', 5);
        
        if (gameState.matchedPairs === 8) {
            clearInterval(gameState.timerInterval);
            const responseTime = (Date.now() - gameState.startTime) / 1000;
            gameState.responseTimes.push(responseTime);
            gameState.correctAnswers = 8;
            setTimeout(endGame, 1000);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '?';
            card2.textContent = '?';
        }, 500);
    }
    
    gameState.flippedCards = [];
}

// End Game
function endGame() {
    clearInterval(gameState.timerInterval);
    
    // Update total stats
    gameState.totalScore += gameState.score;
    if (gameState.score > 0) {
        gameState.challengesWon++;
    }
    
    // Calculate stats
    const totalQuestions = gameState.correctAnswers + gameState.wrongAnswers;
    const accuracy = totalQuestions > 0 ? Math.round((gameState.correctAnswers / totalQuestions) * 100) : 0;
    const avgTime = gameState.responseTimes.length > 0 
        ? (gameState.responseTimes.reduce((a, b) => a + b, 0) / gameState.responseTimes.length).toFixed(1)
        : 0;
    
    // Update results display
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('correctAnswers').textContent = gameState.correctAnswers;
    document.getElementById('wrongAnswers').textContent = gameState.wrongAnswers;
    document.getElementById('accuracy').textContent = accuracy + '%';
    document.getElementById('avgTime').textContent = avgTime + 's';
    
    // Determine achievement
    let badge, title, text;
    if (accuracy >= 90) {
        badge = '🏆';
        title = 'Perfect Champion!';
        text = 'You\'re absolutely brilliant!';
        createParticles('🎉', 30);
    } else if (accuracy >= 70) {
        badge = '🥇';
        title = 'Excellent Work!';
        text = 'You\'re doing great!';
        createParticles('⭐', 20);
    } else if (accuracy >= 50) {
        badge = '🥈';
        title = 'Good Job!';
        text = 'Keep practicing!';
        createParticles('👏', 15);
    } else {
        badge = '🥉';
        title = 'Nice Try!';
        text = 'Every attempt makes you better!';
        createParticles('💪', 10);
    }
    
    document.getElementById('badge').textContent = badge;
    document.getElementById('achievementTitle').textContent = title;
    document.getElementById('achievementText').textContent = text;
    
    showScreen('resultsScreen');
}

// Show Menu
function showMenu() {
    document.getElementById('totalScore').textContent = gameState.totalScore;
    document.getElementById('challengesWon').textContent = gameState.challengesWon;
    showScreen('menuScreen');
}

// Restart Challenge
function restartChallenge() {
    selectMode(gameState.currentMode);
}

// Particle Effects
function createParticles(emoji, count) {
    const container = document.getElementById('particles');
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = emoji;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 0.5 + 's';
        container.appendChild(particle);
        
        setTimeout(() => particle.remove(), 3000);
    }
}

// Initialize - Show welcome screen
document.addEventListener('DOMContentLoaded', () => {
    showScreen('welcomeScreen');
});

// Enter key support for name input
document.getElementById('playerName').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startGame();
    }
});
