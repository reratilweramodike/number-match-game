//GET HTML ELEMENTS
const board = document.getElementById("gameBoard");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const displayMoves = document.getElementById("displayMoves");
const displayMatches = document.getElementById("displayMatches");
const displayScore = document.getElementById("displayScore");


//VARIABLES TO MAINTAIN GAME STATE
let cards = [];
let flippedCards = [];
let matches = 0;
let moves = 0;
let score = 0;


//LOAD SETTINGS FROM THE LAUNCHER
let settings = JSON.parse(sessionStorage.getItem("gameSettings"));

if (settings) {
    document.getElementById("displayPlayer").innerText = settings.playerName;
    document.getElementById("displayDifficulty").innerText = settings.difficulty;
    document.getElementById("displayBoardSize").innerText = settings.boardSize;
    document.getElementById("displayPairType").innerText = settings.pairType;
}


//START GAME 
startBtn.addEventListener("click", startGame);

function startGame() {
    resetGame();
    createBoard();
}

//RESET GAME
resetBtn.addEventListener("click", resetGame);

function resetGame() {
    cards = [];
    flippedCards = [];
    matches = 0;
    moves = 0;
    score = 0;

    updateStats();
    board.innerHTML = "";
}

//BACK TO SETTINGS BUTTON
const backBtn = document.getElementById("backBtn");

if (backBtn) {
    backBtn.addEventListener("click", function() {
        window.close();
    });
}

//GENERATE PAIRS OF NUMBERS
function generatePairs() {
    const pairs = [];

     
    for (let i = 1; i <= 8; i++) {
        pairs.push({ value: i, match: i});
    }

    return pairs;
}


//CREATE GAME BOARD
function createBoard() {
    board.innerHTML = "";
    
    let originalCards = generatePairs();    
    let allCards = [];
    
    for (let i = 0; i < originalCards.length; i++) {
        allCards.push(originalCards[i]);
    }
    for (let i = 0; i < originalCards.length; i++) {
        allCards.push(originalCards[i]);
    }
    for (let i = 0; i < allCards.length; i++) {
        let randomSpot = Math.floor(Math.random() * allCards.length);
        let holdCard = allCards[i];
        allCards[i] = allCards[randomSpot];
        allCards[randomSpot] = holdCard;
    }
    
    cards = allCards;
    
    for (let i = 0; i < cards.length; i++) {
        let cardDiv = document.createElement("div");
        cardDiv.className = "number-card";
        cardDiv.setAttribute("data-index", i);
        cardDiv.onclick = flipCard;
        board.appendChild(cardDiv);
    }
}

//FLIP THE CARD 
function flipCard() {
    let card = this;
    let index = card.getAttribute("data-index");
    
    if (flippedCards.length === 2) {
        return;
    }
    if (card.className === "number-card flipped") {
        return;
    }
    
    card.className = "number-card flipped";
    card.innerHTML = cards[index].value;

    let newFlippedCard = {
        element: card,
        data: cards[index]
    };
    flippedCards.push(newFlippedCard);
    
    if (flippedCards.length === 2) {
        checkMatch();
    }
}

//CHECK IF THE CARDS MATCH
function checkMatch() {
    //cards do match
    moves = moves + 1;
    
    let firstCard = flippedCards[0];
    let secondCard = flippedCards[1];
    
    if (firstCard.data.value === secondCard.data.value) {
   
        matches = matches + 1;
        score = score + 10;
        
        firstCard.element.className = firstCard.element.className + " matched";
        secondCard.element.className = secondCard.element.className + " matched";
        
        flippedCards = [];
        
        updateStats();
        
        if (matches === cards.length / 2) {
            alert("You beat the game!");
        }
    } 
    else {
         //cards dont match
        function flipBack() {
           
            firstCard.element.className = "number-card";
            secondCard.element.className = "number-card";
            
            firstCard.element.innerHTML = "";
            secondCard.element.innerHTML = "";
            
            flippedCards = [];
        }
        
        setTimeout(flipBack, 1000);
    }
    
    updateStats();
}


//UPDATE UI WITH CURRENT GAME STATS
function updateStats() {
    displayMoves.innerText = moves;
    displayMatches.innerText = matches;
    displayScore.innerText = score;
}