// engine/
import Import from './Import.js';
const { Game, Confiner } = Import;

import Player from './player.js';
import Platform from './platform.js';
import Vilain from './vilain.js';
import Tile from './tile.js';
import End from './end.js';
import PlayerUI from './playerUI.js';
import Collectible from './collectible.js';
import Checkpoint from './checkpoint.js';
import { Images } from '../engine/resources.js';
import { estNegatif, surChangementForme, initialiserIndicateurs, setProgression, setEtoiles, setVies, afficherGameOver } from '../polaroid.js';

const TILE = 16;
const ZOOM = 4;
// ground.png is 64x64, with non-transparent pixels in rows 0 through 19.
const GROUND_BOUNDS = { x: 0, y: 0, width: 1, height: 20 / 64 };

// Map legend: s start, e end, c star, p checkpoint, . air, ~ water, d ground, w ground over water, | wall, v vilain
// mapTexts: [positive map, negative map]; the negative one is shown after pressing E.
class Level extends Game
{
    constructor(name, mapTexts) {
        super(name);
        this.maps = mapTexts.map((text) => text.split(/\r?\n/).filter((line) => line.length > 0));
        const rows = this.maps[0];
        const cols = Math.max(...rows.map((row) => row.length));
        this.mapWidth = cols * TILE;
        this.mapHeight = rows.length * TILE;
        this.setViewport(Math.min(this.mapWidth, this.mapHeight), this.mapHeight, ZOOM);
        this.won = false;
        this.gameOver = false;
        this.activeCheckpoint = null;
        this.collectedStars = new Set();
        this.stars = [];
        this.maps.forEach((map, mapIndex) => {
            map.forEach((row, r) => {
                [...row].forEach((char, c) => {
                    if (char.toLowerCase() === 'c') {
                        this.stars.push({ id: `${mapIndex}:${r}:${c}`, x: c * TILE });
                    }
                });
            });
        });
        this.stars.sort((a, b) => a.x - b.x);
        const startColumn = rows.find((row) => row.toLowerCase().includes('s'))?.toLowerCase().indexOf('s') ?? 0;
        const endColumn = rows.find((row) => row.toLowerCase().includes('e'))?.toLowerCase().indexOf('e') ?? cols - 1;
        this.progressStart = startColumn * TILE;
        this.progressEnd = endColumn * TILE;
        initialiserIndicateurs(this.stars.length);

        this.player = new Player(0, 0);
        this.mapObjects = [];
        this.addGameObject(new PlayerUI(10, 10));
        this.addGameObject(this.player);
        this.loadMap(estNegatif() ? 1 : 0, true);

        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, 0, this.mapWidth, this.mapHeight);
        this.unsubscribe = surChangementForme((negatif) => this.loadMap(negatif ? 1 : 0, false));
    }

    // Replaces every map block and vilain with those of the given map; the player stays where it is.
    loadMap(index, placePlayer) {
        const mapIndex = Math.min(index, this.maps.length - 1);
        const rows = this.maps[mapIndex];
        for (const obj of this.mapObjects) this.removeGameObject(obj);
        const objects = [];

        rows.forEach((row, r) => {
            [...row].forEach((char, c) => {
                const x = c * TILE;
                const y = r * TILE;
                switch (char.toLowerCase()) {
                    case 's':
                        objects.push(new Tile(x, y, TILE, 'start', Images.start));
                        if (placePlayer) {
                            this.player.x = x;
                            this.player.y = y + TILE - this.player.height;
                            this.player.lastStart = {x: this.player.x, y: this.player.y};
                        }
                        break;
                    case 'e':
                        objects.push(new End(x, y, TILE, Images.end));
                        break;
                    case 'w':
                        if (r >= rows.length - 2) objects.push(new Tile(x, y, TILE, 'water', Images.water));
                        objects.push(new Platform(x, y, TILE, TILE, 'brown', Images.ground, GROUND_BOUNDS));
                        break;
                    case 'd':
                        objects.push(new Platform(x, y, TILE, TILE, 'brown', Images.ground, GROUND_BOUNDS));
                        break;
                    case '|':
                        objects.push(new Tile(x, y, TILE, 'wall', Images.wall, true));
                        break;
                    case '~':
                        if (r >= rows.length - 2) objects.push(new Tile(x, y, TILE, 'water', Images.water));
                        break;
                    case 'v':
                        objects.push(new Vilain(x, y, TILE, 'snake'));
                        break;
                    case 'p':
                        objects.push(new Checkpoint(x, y, TILE, TILE,
                            this.activeCheckpoint?.x === x && this.activeCheckpoint?.y === y));
                        break;
                    case 'c': {
                        const id = `${mapIndex}:${r}:${c}`;
                        if (!this.collectedStars.has(id)) {
                            const star = new Collectible(x, y, TILE, TILE, 'gold', Images.star);
                            star.starId = id;
                            objects.push(star);
                        }
                        break;
                    }
                }
            });
        });

        // Added before the UI and the player so they are drawn on top.
        const front = this.gameObjects.filter((obj) => !this.mapObjects.includes(obj));
        this.gameObjects = [...objects, ...front.filter((obj) => !objects.includes(obj))];
        for (const obj of objects) obj.game = this;
        this.gameObjectsToRemove = this.gameObjectsToRemove.filter((obj) => !objects.includes(obj));
        this.mapObjects = objects;
    }

    collectStar(star) {
        this.collectedStars.add(star.starId);
        setEtoiles(this.stars.map((item) => this.collectedStars.has(item.id)));
    }

    endGame() {
        this.gameOver = true;
        setVies(this.player.lives);
        afficherGameOver();
    }

    update() {
        if (this.won || this.gameOver) return;
        for (const obj of this.gameObjects) {
            obj.update(this.deltaTime);
            if (this.won || this.gameOver) break;
        }
        this.gameObjects = this.gameObjects.filter((obj) => !this.gameObjectsToRemove.includes(obj));
        this.gameObjectsToRemove = [];
        this.player.x = Math.max(0, Math.min(this.mapWidth - this.player.width, this.player.x));
        const distance = this.progressEnd - this.progressStart;
        setProgression(this.won ? 1 : distance > 0 ? (this.player.x - this.progressStart) / distance : 0);
    }

    draw() {
        super.draw();
        this.ctx.save();
        this.ctx.scale(this.zoom, this.zoom);
        this.ctx.translate(-this.camera.x, -this.camera.y);
        this.ctx.font = '6px Arial';
        this.ctx.textBaseline = 'top';
        this.ctx.fillStyle = 'black';
        const hints = [
            { x: 16, y: 65, text: 'Arrow keys: move   Space: jump' },
            { x: 105, y: 105, text: 'Press Enter to throw the axe' },
            { x: 365, y: 90, text: 'Press E to switch worlds' }
        ];
        for (const hint of hints) {
            this.ctx.fillText(hint.text, hint.x, hint.y);
        }
        this.ctx.restore();
        if (this.won) {
            const cx = this.canvas.width / 2;
            const cy = this.canvas.height / 2;
            this.ctx.font = `${8 * ZOOM}px Arial`;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillStyle = 'black';
            this.ctx.fillText('You win!', cx, cy);
        }
    }
}

export default Level;
