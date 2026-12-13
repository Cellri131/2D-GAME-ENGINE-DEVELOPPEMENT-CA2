import Import from './Import.js';
const { GameObject, Renderer, Physics} = Import;

class Checkpoint extends GameObject {
    constructor(x, y, w, h, img) {
        super(x, y);
        this.tag = "checkpoint";
        this.addComponent(new Physics({x: 0, y: 0},{x: 0, y: 0},{x: 0, y: 0}));
        this.addComponent(new Renderer('gold', w, h, img));
    }

    update(deltaTime) {
        let physics = this.getComponent(Physics);
        let player = this.game.gameObjects.find(obj => obj.tag === "player");

        if(physics.isColliding(player.getComponent(Physics))) {
            player.setCheckpoint(this);
        }
    }
}

export default Checkpoint;