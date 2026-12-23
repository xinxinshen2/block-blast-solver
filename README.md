# Block Blast Solver

A lightweight, browser-based solver for 8×8 Block Blast puzzles.

Upload a screenshot and find the best placement sequence for the current three blocks — no installation, account, or API key required.

**[Play / 在线解题](https://xinxinshen2.github.io/block-blast-solver/)** · [Report an issue](https://github.com/xinxinshen2/block-blast-solver/issues)

## Features

- Automatic board and block recognition from screenshots.
- Exhaustive search of legal placements and block orders.
- Step-by-step visual solutions and dead-end detection.
- Editable board and block shapes for correcting recognition errors.
- Mobile-friendly interface with local image processing.

## How to use

1. Upload, drag and drop, or paste a game screenshot.
2. Verify the detected board and three blocks; correct any mismatched cells.
3. Select **计算最佳解法** (Find best solution) if a solution is not displayed automatically.
4. Follow the illustrated placement sequence in the game.

## How it works

The solver uses pixel-based recognition and depth-first search (DFS) with bitmask-based board representation and state memoization.

Solutions are ranked by:

1. Number of blocks successfully placed.
2. Number of rows and columns cleared.
3. Remaining board flexibility, favoring larger open areas and fewer isolated empty cells.

All computation runs locally in the browser. Screenshots are not sent to a server.

Recognition is designed for the supported vertical screenshot layout. Other screen ratios, themes, or cropped images may require manual correction. The solver searches the current three blocks without rotation; it does not predict future blocks or guarantee the highest possible long-term game score.

## Run locally

Open `index.html` with `solver.js` in the same directory. No dependencies or build process are required.

Optional regression tests: `node test.js`.

## Author & license

**Developed by [xinxinshen2](https://github.com/xinxinshen2)**

Copyright © 2026 xinxinshen2. All rights reserved.

Personal, non-commercial use of the hosted application is permitted. Unauthorized copying, modification, redistribution, rehosting, or commercial exploitation of the source code is prohibited, subject to applicable law and GitHub's Terms of Service. See [LICENSE](LICENSE) for details.

This is an independent, unofficial project and is not affiliated with the game developer.
