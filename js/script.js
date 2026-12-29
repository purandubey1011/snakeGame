// game constants & variable
let inputDir = {x:0,y:0}
let movedDir = {x:0,y:0} // direction of the last step
const foodSound = new Audio('music/food.mp3');
const gameOverSound = new Audio('music/gameover.mp3');
const moveSound = new Audio('music/move.mp3');
const musicSound = new Audio('music/music.mp3');
let lastPaintTime = 0
let speed = 5
let score = 0
let snakeArr = [
    {x:13,y:15}
]
let food = {x:6,y:7}
const board = document.getElementById('board')
const scoreText = document.getElementById('score')

// ************************

// game functions
function main(currentTime) {
    window.requestAnimationFrame(main)

    if((currentTime-lastPaintTime)/1000 < 1/speed){
        return;
    }
    lastPaintTime = currentTime;
    gameEngine()
}

function isCollide(snake) {
    // if the snake hits itself
    for (let i = 1; i < snakeArr.length; i++) {
        if(snake[i].x===snake[0].x && snake[i].y===snake[0].y){
            return true;
        }
    }
    // if the snake hits the wall
    if(snake[0].x >= 18 || snake[0].x <= 0 || snake[0].y >= 18 || snake[0].y <= 0){
        return true
    }
    return false
}

function gameEngine(){
    // part 1 : updating the snake array
    if(isCollide(snakeArr)){
        gameOverSound.play();
        musicSound.pause();
        inputDir={x:0,y:0};
        movedDir={x:0,y:0};
        alert('Game over! Press an arrow key to play again.');
        snakeArr=[ {x:13,y:15} ];
        musicSound.play();
        score = 0;
        scoreText.textContent = `Score: ${score}`;
    }

    // speed handling
    if(snakeArr.length == 0){
        speed = 3
    }else if(snakeArr.length <= 3){
        speed = 5
    }
    else if(snakeArr.length <= 5){
        speed = 7
    }
    else if(snakeArr.length <= 7){
        speed = 9
    } else{
        speed=10
    }

    // if you have eaten food then increament the score and regenerate the food
    if(snakeArr[0].y===food.y && snakeArr[0].x===food.x){
        foodSound.play();
        score += 1;
        scoreText.textContent = `Score: ${score}`;
        snakeArr.unshift({x:snakeArr[0].x+inputDir.x,y:snakeArr[0].y+inputDir.y})
        let a =2;
        let b =16;
        food = {x:Math.round(a+(b-a)*Math.random()),y:Math.round(a+(b-a)*Math.random())}
    }

    // moving the snake 
    for (let i = snakeArr.length-2; i >= 0 ; i--) {
        
        snakeArr[i+1]={...snakeArr[i]}
     }

    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y;
    movedDir = inputDir;
    
    // part 2 : display the snake and food
    // display the snake
    board.innerHTML = "";
    snakeArr.forEach((e,index)=>{
        const snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;

        if(index===0){
            snakeElement.classList.add('head')
        }
        else{
        snakeElement.classList.add('snake')
        }

        board.appendChild(snakeElement)
    })

    // display the food 
    
        const foodElement = document.createElement('div');
        foodElement.style.gridRowStart = food.y
        foodElement.style.gridColumnStart = food.x
        foodElement.classList.add('food')
        board.appendChild(foodElement)
    
}



// main logic start here

window.requestAnimationFrame(main)
const directions = {
    ArrowUp: {x:0,y:-1},
    ArrowDown: {x:0,y:1},
    ArrowLeft: {x:-1,y:0},
    ArrowRight: {x:1,y:0},
}

window.addEventListener('keydown',e=>{
    const next = directions[e.key]
    if(!next) return; // ignore every other key
    e.preventDefault();

    // the snake cannot turn straight back into itself
    const isReverse = snakeArr.length > 1 && next.x === -movedDir.x && next.y === -movedDir.y;
    if(isReverse) return;

    inputDir = next;
    moveSound.play();
})
