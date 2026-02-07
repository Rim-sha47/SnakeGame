const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const box = 20; // size of each snake segment
let snake = [{x: 8*box, y: 8*box}];
let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

let score = 0;
let direction;

document.addEventListener('keydown', changeDirection);

function changeDirection(event) {
  if(event.keyCode === 37 && direction !== 'RIGHT') direction = 'LEFT';
  else if(event.keyCode === 38 && direction !== 'DOWN') direction = 'UP';
  else if(event.keyCode === 39 && direction !== 'LEFT') direction = 'RIGHT';
  else if(event.keyCode === 40 && direction !== 'UP') direction = 'DOWN';
}

function collision(head, array) {
  for(let i = 0; i < array.length; i++) {
    if(head.x === array[i].x && head.y === array[i].y) return true;
  }
  return false;
}

function draw() {
  ctx.fillStyle = '#222';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for(let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? 'lime' : 'green';
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  ctx.fillStyle = 'red';
  ctx.fillRect(food.x, food.y, box, box);

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if(direction === 'LEFT') snakeX -= box;
  if(direction === 'UP') snakeY -= box;
  if(direction === 'RIGHT') snakeX += box;
  if(direction === 'DOWN') snakeY += box;

  // Eat food
  if(snakeX === food.x && snakeY === food.y) {
    score++;
    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box
    };
  } else {
    snake.pop();
  }

  const newHead = {x: snakeX, y: snakeY};

  // Game over
  if(snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height || collision(newHead, snake)) {
    clearInterval(game);
    alert('Game Over! Score: ' + score);
  }

  snake.unshift(newHead);
}

const game = setInterval(draw, 100);