# Snake Game

[![Live Demo](https://img.shields.io/badge/Live-Demo-00e5d4?style=flat-square)](https://jerichonega.github.io/snake-game/)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Canvas API](https://img.shields.io/badge/Canvas_API-E34F26?style=flat-square&logo=html5&logoColor=white)

Classic Snake built with the HTML5 Canvas API and vanilla JavaScript. No libraries, no frameworks — just a game loop, a grid, and collision detection.

## Controls

| Key | Action |
|---|---|
| ↑ Arrow | Move up |
| ↓ Arrow | Move down |
| ← Arrow | Move left |
| → Arrow | Move right |

## Features

- 20×20 grid canvas game loop at 100ms intervals
- Wall wrap-around — hitting an edge teleports to the other side
- Self-collision detection triggers game over
- Score counter drawn directly on the canvas

## Run Locally

```bash
git clone https://github.com/jerichoNega/snake-game.git
cd snake-game
open index.html
```

## Technical Notes

The game runs on a `setInterval` loop at 100ms (10 fps). Each tick:
1. Clears the canvas
2. Draws the snake segments and food
3. Calculates the new head position based on current direction
4. Applies wall wrap-around with modular arithmetic
5. Checks for food collision (grow) vs. no collision (pop tail)
6. Checks for self-collision (game over)

Direction changes are buffered via `keydown` events and only applied at the start of the next tick — this prevents 180° reversals.

## What's Next

- [ ] Touch/swipe controls for mobile
- [ ] Speed increases as score grows
- [ ] High score persistence with localStorage
- [ ] Multiple food items
