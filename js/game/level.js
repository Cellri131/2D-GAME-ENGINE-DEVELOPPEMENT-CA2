// engine/
import Import from './Import.js';
const { Game, Confiner } = Import;

import Player from './player.js';
import Platform from './platform.js';
import Vilain from './vilain.js';
import Tile from './tile.js';
import End from './end.js';
import PlayerUI from './playerUI.js';
import { Images } from '../engine/resources.js';
import { estNegatif, surChangementForme } from '../polaroid.js';

const TILE = 16;
const ZOOM = 4;

// Map legend: s start, e end, . air, ~ water, d ground, w ground over water, | wall, v vilain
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
        this.setViewport(this.mapWidth, this.mapHeight, ZOOM);
        this.won = false;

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
        const rows = this.maps[Math.min(index, this.maps.length - 1)];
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
                        objects.push(new Tile(x, y, TILE, 'water', Images.water));
                        objects.push(new Platform(x, y, TILE, TILE, 'brown', Images.ground));
                        break;
                    case 'd':
                        objects.push(new Platform(x, y, TILE, TILE, 'brown', Images.ground));
                        break;
                    case '|':
                        objects.push(new Tile(x, y, TILE, 'wall', Images.wall, true));
                        break;
                    case '~':
                        objects.push(new Tile(x, y, TILE, 'water', Images.water));
                        break;
                    case 'v':
                        objects.push(new Vilain(x, y, TILE, 'snake'));
                        break;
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

    update() {
        if (this.won) return;
        super.update();
        this.player.x = Math.max(0, Math.min(this.mapWidth - this.player.width, this.player.x));
    }

    draw() {
        super.draw();
        if (this.won) {
            const cx = this.canvas.width / 2;
            const cy = this.canvas.height / 2;
            this.ctx.font = `bold ${8 * ZOOM}px Arial`;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.lineWidth = 6;
            this.ctx.strokeStyle = 'black';
            this.ctx.fillStyle = 'white';
            this.ctx.strokeText('Gagné !', cx, cy);
            this.ctx.fillText('Gagné !', cx, cy);
        }
    }
}

export default Level;
