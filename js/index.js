// Game Constants & Variables
let inputDir = {x: 0, y: 0};

const foodSound = new Audio('food.mp3');
const gameOverSound = new Audio('gameover.mp3');
const moveSound = new Audio('move.mp3');
const musicSound = new Audio('music.mp3');

let speed = 5;
let score = 0;
let lastPaintTime = 0;

let snakeArr = [
    {x: 13, y: 15}
];

food = {x: 6, y: 7};

// Get HTML Elements
const board = document.getElementById('board');
const scoreBox = document.getElementById('scoreBox');
const hiscoreBox = document.getElementById('hiscoreBox');

let hiscoreval;

// Change Direction Function
function changeDirection(direction) {

    if (direction === 'up') {
        inputDir = {x: 0, y: -1};
    }
    else if (direction === 'down') {
        inputDir = {x: 0, y: 1};
    }
    else if (direction === 'left') {
        inputDir = {x: -1, y: 0};
    }
    else if (direction === 'right') {
        inputDir = {x: 1, y: 0};
    }

    musicSound.play().catch(() => {});
    moveSound.play().catch(() => {});
}

// Game Functions
function main(ctime) {

    window.requestAnimationFrame(main);

    if ((ctime - lastPaintTime) / 1000 < 1 / speed) {
        return;
    }

    lastPaintTime = ctime;
    gameEngine();
}

function isCollide(snake) {

    for (let i = 1; i < snakeArr.length; i++) {

        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            return true;
        }
    }

    if (
        snake[0].x >= 18 ||
        snake[0].x <= 0 ||
        snake[0].y >= 18 ||
        snake[0].y <= 0
    ) {
        return true;
    }

    return false;
}

function gameEngine() {

    if (isCollide(snakeArr)) {

        gameOverSound.play().catch(() => {});
        musicSound.pause();

        inputDir = {x: 0, y: 0};

        alert("Game Over. Press any key to play again!");

        snakeArr = [{x: 13, y: 15}];

        musicSound.play().catch(() => {});

        score = 0;
    }

    if (snakeArr[0].y === food.y && snakeArr[0].x === food.x) {

        foodSound.play().catch(() => {});

        score += 1;

        if (score > hiscoreval) {

            hiscoreval = score;

            localStorage.setItem("hiscore", JSON.stringify(hiscoreval));

            hiscoreBox.innerHTML = "HiScore: " + hiscoreval;
        }

        scoreBox.innerHTML = "Score: " + score;

        snakeArr.unshift({
            x: snakeArr[0].x + inputDir.x,
            y: snakeArr[0].y + inputDir.y
        });

        let a = 2;
        let b = 16;

        food = {
            x: Math.round(a + (b - a) * Math.random()),
            y: Math.round(a + (b - a) * Math.random())
        };
    }

    for (let i = snakeArr.length - 2; i >= 0; i--) {

        snakeArr[i + 1] = {...snakeArr[i]};
    }

    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y;

    board.innerHTML = "";

    snakeArr.forEach((e, index) => {

        let snakeElement = document.createElement('div');

        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;

        if (index === 0) {
            snakeElement.classList.add('head');
        }
        else {
            snakeElement.classList.add('snake');
        }

        board.appendChild(snakeElement);
    });

    let foodElement = document.createElement('div');

    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;

    foodElement.classList.add('food');

    board.appendChild(foodElement);
}


// Main Logic

let hiscore = localStorage.getItem("hiscore");

if (hiscore === null) {

    hiscoreval = 0;

    localStorage.setItem("hiscore", JSON.stringify(hiscoreval));

}
else {

    hiscoreval = JSON.parse(hiscore);

    hiscoreBox.innerHTML = "HiScore: " + hiscore;
}

window.requestAnimationFrame(main);


// Keyboard Controls
window.addEventListener('keydown', e => {

    if (e.key.startsWith('Arrow')) {
        e.preventDefault();
    }

    switch (e.key) {

        case "ArrowUp":
        case "w":
        case "W":
            changeDirection('up');
            break;

        case "ArrowDown":
        case "s":
        case "S":
            changeDirection('down');
            break;

        case "ArrowLeft":
        case "a":
        case "A":
            changeDirection('left');
            break;

        case "ArrowRight":
        case "d":
        case "D":
            changeDirection('right');
            break;
    }
});


// Mobile Touch Buttons

document.getElementById('upBtn').addEventListener('click', () => {
    changeDirection('up');
});

document.getElementById('downBtn').addEventListener('click', () => {
    changeDirection('down');
});

document.getElementById('leftBtn').addEventListener('click', () => {
    changeDirection('left');
});

document.getElementById('rightBtn').addEventListener('click', () => {
    changeDirection('right');
});


// Swipe Controls

let touchStartX = 0;
let touchStartY = 0;

board.addEventListener('touchstart', e => {

    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;

}, {passive: true});

board.addEventListener('touchend', e => {

    let touchEndX = e.changedTouches[0].screenX;
    let touchEndY = e.changedTouches[0].screenY;

    let diffX = touchEndX - touchStartX;
    let diffY = touchEndY - touchStartY;

    if (Math.abs(diffX) > Math.abs(diffY)) {

        if (diffX > 30) {
            changeDirection('right');
        }
        else if (diffX < -30) {
            changeDirection('left');
        }

    }
    else {

        if (diffY > 30) {
            changeDirection('down');
        }
        else if (diffY < -30) {
            changeDirection('up');
        }
    }

}, {passive: true});