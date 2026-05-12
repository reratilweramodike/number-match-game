// Get elements from the page
let openGameBtn = document.getElementById("openGameBtn");
let previewText = document.getElementById("previewText");
let setupForm = document.getElementById("setupForm");

setupForm.onchange = updatePreview;

//Function to show current settings
function updatePreview() {
    let name = document.getElementById("playerName").value;
    let board = document.getElementById("boardSize").value;
    let difficulty = document.getElementById("difficulty").value;
    
    if (name === "") {
        name = "Player";
    }
    previewText.innerHTML = "Player: " + name + " | Board: " + board + " | Difficulty: " + difficulty;
}

// When Open Game button is clicked
openGameBtn.onclick = function() {
    let name = document.getElementById("playerName").value;
    
    if (name === "") {
        alert("Please enter a player name!");
        return;
    }
    
    let boardSize = document.getElementById("boardSize").value;
    let difficulty = document.getElementById("difficulty").value;
    let pairTypeRadios = document.getElementsByName("pairType");
    let selectedPairType = "";
    
    for (let i = 0; i < pairTypeRadios.length; i++) {
        if (pairTypeRadios[i].checked) {
            selectedPairType = pairTypeRadios[i].value;
            break;
        }
    }

    let settings = {
        playerName: name,
        boardSize: boardSize,
        difficulty: difficulty,
        pairType: selectedPairType
    };

    let settingsString = JSON.stringify(settings);
    sessionStorage.setItem("gameSettings", settingsString);
    
    window.open("game.html", "_blank", "width=900,height=700");
};