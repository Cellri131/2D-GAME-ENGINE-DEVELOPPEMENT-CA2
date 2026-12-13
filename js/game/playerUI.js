import Import from './Import.js';
import { setVies } from '../polaroid.js';
const { GameObject } = Import;

class PlayerUI extends GameObject {
    constructor(x, y) {
        super(x, y);
        setVies(3);
    }

    update(deltaTime) {
        let player = this.game.gameObjects.find((obj) => obj.tag === "player");
        setVies(player.lives);
        super.update(deltaTime);
    }
}

export default PlayerUI;