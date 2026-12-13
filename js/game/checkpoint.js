import Import from './Import.js';
import { Images } from '../engine/resources.js';
const { GameObject, Renderer, Physics} = Import;

class Checkpoint extends GameObject {
    constructor(x, y, w, h, active = false) {
        super(x, y);
        this.tag = "checkpoint";
        this.height = h;
        this.active = active;
        this.addComponent(new Physics({x: 0, y: 0},{x: 0, y: 0},{x: 0, y: 0}));
        this.addComponent(new Renderer('gold', w, h, active ? Images.checkpointActive : Images.checkpointInactive));
    }

    update(deltaTime) {
        const player = this.game.gameObjects.find(obj => obj.tag === "player");
        if (!this.active && player && this.getComponent(Physics).isColliding(player.getComponent(Physics))) {
            for (const checkpoint of this.game.gameObjects.filter(obj => obj.tag === "checkpoint" && obj.active)) {
                checkpoint.active = false;
                checkpoint.getComponent(Renderer).image = Images.checkpointInactive;
            }
            this.active = true;
            this.game.activeCheckpoint = {x: this.x, y: this.y};
            this.getComponent(Renderer).image = Images.checkpointActive;
            player.setCheckpoint(this);
        }
    }
}

export default Checkpoint;