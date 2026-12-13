# 15 Puzzle

A browser-based sliding puzzle game built with HTML, CSS and JavaScript.

The goal is to arrange the numbered tiles in ascending order by moving them into the empty space.

## Features

- Custom board sizes from 3×3 up to 10×10.
- Randomly generated, always solvable puzzles.
- Timer and move counter.
- Keyboard controls using arrow keys.
- Undo – undo your last move.
- Hint – highlights a possible move.
- Pause and resume.
- Personal best times and move records.
- Statistics for each board size.
- LocalStorage for saving records.
- Responsive design.

## Technologies

- HTML5
- CSS3
- JavaScript
- LocalStorage

## Getting Started

Clone the repository:

```bash
git clone https://github.com/deticek/15-puzzle-game.git
```

Open the project folder in Visual Studio Code and run `index.html` using Live Server.

You can also open `index.html` directly in your browser.

## Project Structure

```text
15-puzzle-game/
│
├── index.html
├── style.css
│
├── game.html
├── game.css
├── script.js
│
├── records.html
├── records.css
│
└── storage.js
```

## Data Storage

Game statistics and personal records are stored locally in the browser using `localStorage`.

No backend, database or external dependencies are required.

Records are saved separately for each board size.

## Author

**Aleks Detiček**

[Portfolio](https://deticek.vercel.app) · [GitHub](https://github.com/deticek)
