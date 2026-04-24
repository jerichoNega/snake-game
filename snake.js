// Select canvas
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game settings
const boxSize = 20; // Size of one grid box
const rows = canvas.height / boxSize;
const cols = canvas.width / boxSize;

// Snake
let snake = [{ x: 10, y: 10 }]; // Snake starts in the middle
let direction = 'RIGHT'; // Initial direction

// Food
let food = {
  x: Math.floor(Math.random() * cols),
  y: Math.floor(Math.random() * rows),
};

// Game score
let score = 0;

// Change direction
document.addEventListener('keydown', changeDirection);

function changeDirection(event) {
  if (event.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
  else if (event.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
  else if (event.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
  else if (event.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
}

// Draw on canvas
function draw() {
  // Clear canvas
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw the snake
  ctx.fillStyle = 'lime';
  for (let segment of snake) {
    ctx.fillRect(segment.x * boxSize, segment.y * boxSize, boxSize, boxSize);
  }

  // Draw the food
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x * boxSize, food.y * boxSize, boxSize, boxSize);

  // Update snake position
  let head = { ...snake[0] };
  if (direction === 'UP') head.y -= 1;
  if (direction === 'DOWN') head.y += 1;
  if (direction === 'LEFT') head.x -= 1;
  if (direction === 'RIGHT') head.x += 1;

  // Wrap around walls
  if (head.x < 0) head.x = cols - 1;          // Left wall wraps to the right
  if (head.x >= cols) head.x = 0;             // Right wall wraps to the left
  if (head.y < 0) head.y = rows - 1;          // Top wall wraps to the bottom
  if (head.y >= rows) head.y = 0;             // Bottom wall wraps to the top

  // Check if the snake eats the food
  if (head.x === food.x && head.y === food.y) {
    score += 1;
    food = {
      x: Math.floor(Math.random() * cols),
      y: Math.floor(Math.random() * rows),
    };
  } else {
    snake.pop(); // Remove last segment if no food eaten
  }

  // Add the new head
  snake.unshift(head);

  // Check for self-collision
  if (snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y)) {
    alert(`Game Over! Your score: ${score}`);
    document.location.reload();
  }

  // Draw the score
  ctx.fillStyle = 'white';
  ctx.font = '20px Arial';
  ctx.fillText(`Score: ${score}`, 10, 20);
}

// Update game state every 100ms
setInterval(draw, 100);
