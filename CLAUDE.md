# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the games

No build step. Open any `.html` file directly in a browser — double-click or use `File > Open`. There are no dependencies, package managers, or servers required.

## Project structure

Each game is a single self-contained `.html` file (markup + CSS + JS in one file). Nothing is shared between files.

- `tictactoe.html` — two-player Tic-Tac-Toe
- `shooter.html` — top-down survival shooter titled "DEADZONE"

## DEADZONE architecture (`shooter.html`)

### Game loop

`requestAnimationFrame` drives everything. `dt` (delta time in seconds) is capped at `0.05` to prevent physics tunnelling on tab-unfocus. The loop: `update(dt)` → `draw(ctx, dt)` → `Input.flush()`.

### State machine

`gameState` cycles through `STATE = { MENU, PLAYING, LEVEL_TRANSITION, GAME_OVER }`. All state transitions go through `setGameState(newState)`, which handles entity reset and level startup.

### Entity arrays

Three global mutable arrays — `enemies[]`, `bullets[]`, `particles[]` — are filtered each frame to remove dead entities. The `dead` flag is set on entities before removal.

### Class hierarchy

```
Enemy (base)
  ├── Walker   — steady tracking movement
  └── Rusher   — periodic charge bursts toward player
Player
Bullet
Particle       — used for blood bursts and muzzle flash
```

### Configuration objects

All numeric tuning lives at the top of the script in named config objects (`PLAYER_CFG`, `ENEMY_CFG`, `LEVELS`, `PARTICLE_CFG`). Edit these to tune balance — do not scatter magic numbers into class methods.

### Singletons

- `Input` — keyboard and mouse state; `Input.flush()` clears one-shot click each frame
- `Camera` — screen shake via `ctx.translate`; `Camera.shake(amount)` to trigger
- `LevelSystem` — wave progression; tracks `currentLevel`, `currentWave`, spawn timing

### HUD

The HUD is an HTML `<div>` overlay positioned absolutely over the canvas with `pointer-events: none`. Canvas rendering (game world) and HUD updates (`updateHUD()`) are separate — don't mix canvas drawing with HUD DOM writes.

## Git workflow

All changes should be committed locally and pushed to `https://github.com/Yechiel02/ClaudeCodeTest` after meaningful edits. Use descriptive commit messages: what changed and why, not just what file was touched.
