# Algo Trainer

Timed coding interview practice that runs entirely in your browser. Pick a problem, solve it in TypeScript or Python, and your answer is graded against hidden tests while the clock runs.

**Live demo:** https://breonknight.github.io/algo-trainer/

![A problem with its prompt, timer, editor and passing tests](docs/screenshots/problem.jpg)

## What it does

**Interview practice.** 25 timed problems covering the patterns interviews lean on: hashing, two pointers, sliding window, binary search, stacks, intervals, grids, BFS, topological sort, union find, Dijkstra, dynamic programming, backtracking and tries.

- Each problem has a prompt, examples, constraints and starter code in both languages.
- A countdown starts when you open a problem and turns red when you run over.
- Run the examples while you work, then submit against the hidden tests. A failed case shows its input, the expected answer and what your code returned.
- The hint names the problem's pattern and explains it. A reference solution unlocks after you submit or run out of time.
- Every submit is saved in your browser, so the list shows what you have solved, your best time, and what needs review: problems you failed, needed the hint for, or finished over time.

![The problem list with solved and untried problems](docs/screenshots/problems.jpg)

**Pattern library.** More than 120 algorithm write ups with complexity, pseudocode and a reference Python implementation. Monster Hunter themed explanations are available behind a toggle for anyone who likes their graph algorithms with a side of monster tracking.

**Everything else.** A Python REPL, video tutorials, CS math and systems design notes, a timebox timer, and a background music player with J Dilla and Madlib instrumentals.

## How grading works

Your code never leaves the browser. It runs in a web worker, so a slow answer cannot freeze the page.

- **TypeScript** is stripped of its types with [Sucrase](https://github.com/alangpierce/sucrase) and run as plain JavaScript.
- **Python** runs in [Pyodide](https://pyodide.org), CPython compiled to WebAssembly. A small harness loads your code, calls your function once per test case and captures anything you print.

Each case gets a fresh copy of its arguments, so changing an input in place cannot leak into the next case. Results pass through JSON in both languages, so a Python tuple and a TypeScript array compare the same way. Problems whose answers can come back in any order, such as grouping anagrams, compare without regard to order.

If a run takes longer than five seconds, the worker is stopped and replaced, and you get a note to check for an infinite loop. That limit only starts once your code begins running, so the first Python run, which downloads Pyodide, is not cut short.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5174.

If you do not need the desktop app, set `ELECTRON_SKIP_BINARY_DOWNLOAD=1` before `npm install` to skip downloading Electron.

```bash
npm test        # Jest for the Electron code, then Vitest for the app
npm run lint
```

The problem tests run every reference solution against all of its cases in both languages. The Python half needs `python3` on your path and is skipped without it.

### Desktop app

```bash
npm run electron:dev     # run it
npm run electron:build   # package it
```

## Adding a problem

Problems live in `src/components/features/interview/problems/`, grouped by topic. A problem lists its prompt, starter code and a reference solution for each language, and its test cases, marking the ones to keep hidden. Add it to a file there and run `npm test`: the problem tests check that it links to a real pattern, has both visible and hidden cases, and that both reference solutions pass every case.

## Project layout

```
src/
  components/features/
    interview/          timed practice: problems, grader, history and pages
    algorithm-trainer/  pattern library, editor and REPL
    ...                 tutorials, CS math, systems design, progress
  lib/                  themes, Python helpers, shared utilities
electron/               desktop app
.github/workflows/      lint, typecheck, tests, and the GitHub Pages deploy
```

## Deployment

Every push to `main` runs lint, the typecheck and the tests, then builds the site and publishes it to GitHub Pages. Pull requests run the same checks without deploying.

## Built with

React, TypeScript, Vite, Tailwind CSS, Monaco Editor, Pyodide, Sucrase, Vitest and Electron.

## License

MIT. See [LICENSE](LICENSE).
