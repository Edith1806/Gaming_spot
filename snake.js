const gamesnake = document.getElementById('gamesnake');
const context = gamesnake.getContext('2d');
const scoreText = document.getElementById('scoreval');
const WIDTH = gamesnake.width;
const HEIGHT = gamesnake.height;
const UNIT = 10;
let foodX;
let foodY;
let xvel = UNIT;
let yvel = 0;
let score = 0;
let active = true;
let started = false;
let snake = [
    { x: UNIT * 3, y: 0 },
    { x: UNIT * 2, y: 0 },
    { x: UNIT, y: 0 },
    { x: 0, y: 0 }
];

window.addEventListener('keydown', KeyPress);
startgame();

function startgame() {
    context.fillStyle = 'black';
    context.fillRect(0, 0, WIDTH, HEIGHT);
    createfood();
    displayfood();
    drawsnake();
}

function clearboard() {
    context.fillStyle = 'black';
    context.fillRect(0, 0, WIDTH, HEIGHT);
}

function createfood() {
    foodX = Math.floor(Math.random() * WIDTH / UNIT) * UNIT;
    foodY = Math.floor(Math.random() * HEIGHT / UNIT) * UNIT;
}

function displayfood() {
    context.fillStyle = 'red';
    context.fillRect(foodX, foodY, UNIT, UNIT);
}

function drawsnake() {
    context.fillStyle = 'white';
    context.strokeStyle = 'black';
    snake.forEach((snakepart) => {
        context.fillRect(snakepart.x, snakepart.y, UNIT, UNIT);
        context.strokeRect(snakepart.x, snakepart.y, UNIT, UNIT);
    });
}

function movesnake() {
    const head = { x: snake[0].x + xvel, y: snake[0].y + yvel };
    snake.unshift(head);
    if(snake[0].x==foodX && snake[0].y==foodY){
        score += 1;
        scoreText.textContent = score;
        createfood();
    }
    else{ 
          snake.pop();
}
}

function nextTick() {
    if(active){
    setTimeout(() => {
        clearboard();
        displayfood();
        movesnake();
        drawsnake();
        checkGameOver();
        nextTick();
    }, 300);
}
else {
    clearboard();
    context.font = "bold 50px serif";
    context.fillStyle = "white";
    context.textAlign = "center";
    context.fillText("Game Over!!",WIDTH/2,HEIGHT/2);
}
}

function KeyPress(event) {
    if(!started){
        started = true;
        nextTick();
    }
    const LEFT = 37;
    const UP = 38;
    const RIGHT = 39;
    const DOWN = 40;

    switch (event.keyCode) {
        case LEFT:
            if (xvel !== UNIT) {
                xvel = -UNIT;
                yvel = 0;
            }
            break;
        case RIGHT:
            if (xvel !== -UNIT) {
                xvel = UNIT;
                yvel = 0;
            }
            break;
        case UP:
            if (yvel !== UNIT) {
                xvel = 0;
                yvel = -UNIT;
            }
            break;
        case DOWN:
            if (yvel !== -UNIT) {
                xvel = 0;
                yvel = UNIT;
            }
            break;
    }
}

function checkGameOver(){
    switch(true){
        case(snake[0].x<0):
        case(snake[0].x>=WIDTH):
        case(snake[0].y<0):
        case(snake[0].y>=HEIGHT):
            active = false;
            break;
    }
}