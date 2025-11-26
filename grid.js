var rows = 5;
var columns = 5;

var currTile;
var otherTile;

var turns = 0;
var moves = 0;

window.onload = function() {
    // Initialize the 5x5 board
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            let tile = document.createElement("img");
            tile.src = "./imgrid/X2r4r.jpg";

            // Drag functionality
            tile.addEventListener("dragstart", dragStart); // Click on image to drag
            tile.addEventListener("dragover", dragOver);   // Drag an image
            tile.addEventListener("dragenter", dragEnter); // Dragging an image into another one
            tile.addEventListener("dragleave", dragLeave); // Dragging an image away from another one
            tile.addEventListener("drop", dragDrop);       // Drop an image onto another one
            tile.addEventListener("dragend", dragEnd);     // After you complete dragDrop

            document.getElementById("board").append(tile);
        }
    }

    // Pieces
    let pieces = [];
    for (let i = 0; i < rows * columns; i++) {
        pieces.push(i.toString()); 
    }
    pieces.reverse();
    for (let i = 0; i < pieces.length; i++) {
        let j = Math.floor(Math.random() * pieces.length);

        // Swap
        let tmp = pieces[i];
        pieces[i] = pieces[j];
        pieces[j] = tmp;
    }

    for (let i = 0; i < pieces.length; i++) {
        let tile = document.createElement("img");
        tile.src = "./imgrid/" + pieces[i] + ".jpg";

        // Drag functionality
        tile.addEventListener("dragstart", dragStart); 
        tile.addEventListener("dragover", dragOver);   
        tile.addEventListener("dragenter", dragEnter); 
        tile.addEventListener("dragleave", dragLeave); 
        tile.addEventListener("drop", dragDrop);       
        tile.addEventListener("dragend", dragEnd);    

        document.getElementById("pieces").append(tile);
    }
}

// Drag tiles
function dragStart() {
    currTile = this; // This refers to the image that was clicked on for dragging
}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
}

function dragLeave() {}

function dragDrop() {
    otherTile = this; // This refers to the image that is being dropped on
}

function dragEnd() {
    if (currTile.src.includes("X2r4r")) {
        return;
    }
    let currImg = currTile.src;
    let otherImg = otherTile.src;
    currTile.src = otherImg;
    otherTile.src = currImg;

    turns += 1;
    moves += 1;
    document.getElementById("turns").innerText = turns;
    
    if (moves >= rows * columns) {
        checkCompletion();
    }
}0

function checkCompletion() {
    let correctCount = 0;
    let tiles = document.getElementById("board").getElementsByTagName("img");
    for (let i = 0; i < tiles.length; i++) {
        let expectedValue = i.toString();
        if (tiles[i].src.includes(expectedValue + ".jpg")) {
            correctCount += 1;
        }
    }

    if (correctCount === rows * columns) {
        let message;
        if (turns <= 50) {
            message = "Excellent job!";
        } else if (turns <= 100) {
            message = "Great job!";
        } else {
            message = "Good effort!";
        }
        alert(`Congratulations! You completed the game in ${turns} turns. ${message}`);

        // Stop background music and play win music
        var backgroundMusic = document.getElementById("backgroundMusic");
        var winMusic = document.getElementById("winMusic");

        backgroundMusic.pause();
        backgroundMusic.currentTime = 0; // Reset the music

        winMusic.play();
    } else {
        alert(`The board is not yet correct. Keep trying!`);
    }
}

function toggleMusic() {
    var music = document.getElementById("backgroundMusic");
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

function toggleReference() {
    var reference = document.getElementById("reference");
    if (reference.style.display === "none") {
        reference.style.display = "block";
    } else {
        reference.style.display = "none";
    }
}
