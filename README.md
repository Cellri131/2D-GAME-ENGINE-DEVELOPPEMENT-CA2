# Polaroid Platformer

A browser-based 2D platform game and a small JavaScript game engine. The level has two versions: the normal world and its negative. Switch between them to pass obstacles, collect three stars, and reach the end.

## Run locally

The game uses JavaScript modules and loads its maps with `fetch`, so serve the project over HTTP rather than opening the HTML file directly.

From the project directory, run:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/polaroid.html` in a browser and click Start. No packages need to be installed.

## Controls

- Left and right arrows: move.
- Space: jump.
- E: switch between the normal and negative worlds.
- Enter: throw an axe in the direction you are facing. Release and press again to throw another.

Collect the three stars and reach the end of the level. Stars remain collected when switching worlds. Touch the checkpoint to set a respawn position; touching an enemy costs a life and returns you there while lives remain. At zero lives, the game ends; reload the page to play again. The Polaroid frame shows lives and level progress.

## Project structure

- `js/engine/`: reusable components for rendering, input, physics, animation, and the game loop.
- `js/game/`: level, player, enemies, and other game objects.
- `resources/levels/`: the normal and negative text maps.
- `resources/images/`: sprites and frame artwork.

## How the maps are read

The level loads `resources/levels/map1.data` for the normal world and `resources/levels/map1N.data` for the negative world. Each line is a row, and each character is one 16-by-16 world-unit tile. The first character of the first row is at the top left: column `c` and row `r` are placed at `(c * 16, r * 16)`. Letters are case-insensitive.

Pressing E replaces the map objects with those from the other file while keeping the player in place. Collected stars and the active checkpoint are retained. Water is rendered only on the bottom two rows.

### In the map

| Title | Image | Character in the program | Quantity per level |
| --- | --- | --- | --- |
| Start | <img src="resources/images/start.png" width="32" alt="Start"> | `s` | 1 |
| End | <img src="resources/images/end.png" width="32" alt="End"> | `e` | 1 |
| Star coin | <img src="resources/images/collectible/star.png" width="32" alt="Star coin"> | `c` | 3 |
| Checkpoint | <img src="resources/images/checkpoint/checkpointD.png" width="32" alt="Inactive checkpoint"> <img src="resources/images/checkpoint/checkpointE.png" width="32" alt="Active checkpoint"> | `p` | 0-inf |
| Snake | <img src="resources/images/vilan/snake/left/snakeLeft_1.png" width="32" alt="Snake"> | `v` | 0-inf |
| Ground | <img src="resources/images/ground/ground.png" width="32" alt="Ground"> | `d` | 0-inf |
| Ground over water | <img src="resources/images/ground/ground.png" width="32" alt="Ground"> <img src="resources/images/water/water1.png" width="32" alt="Water"> | `w` | 0-inf |
| Water | <img src="resources/images/water/water1.png" width="32" alt="Water"> | `~` | 0-inf |
| Wall | <img src="resources/images/wall/wall.png" width="32" alt="Wall"> | <code>&#124;</code> | 0-inf |
| Empty space | — | `.` | 0-inf |

## The Polaroid frame

The game canvas sits inside a responsive CSS frame. The frame uses a nine-slice border image, so its edges and larger bottom border can stretch around the screen. The stars, lives, and progress marker are displayed over the frame.

Pressing E swaps the level map and changes the frame between its positive and negative images. The negative mode also inverts the canvas colors. The frame image changes with the player's remaining lives:

| Mode | 3 lives | 2 lives | 1 life | 0 lives |
| --- | --- | --- | --- | --- |
| Positive | <img src="resources/images/canvas/positive_3.png" width="100" alt="Positive frame with 3 lives"> | <img src="resources/images/canvas/positive_2.png" width="100" alt="Positive frame with 2 lives"> | <img src="resources/images/canvas/positive_1.png" width="100" alt="Positive frame with 1 life"> | <img src="resources/images/canvas/positive_0.png" width="100" alt="Positive frame with 0 lives"> |
| Negative | <img src="resources/images/canvas/negative_3.png" width="100" alt="Negative frame with 3 lives"> | <img src="resources/images/canvas/negative_2.png" width="100" alt="Negative frame with 2 lives"> | <img src="resources/images/canvas/negative_1.png" width="100" alt="Negative frame with 1 life"> | <img src="resources/images/canvas/negative_0.png" width="100" alt="Negative frame with 0 lives"> |