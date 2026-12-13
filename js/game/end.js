import Import from './Import.js';
const { GameObject, Renderer, Physics } = Import;

class End extends GameObject {
    constructor(x, y, size, img) {
        super(x, y);
        this.tag = 'end';
        this.addComponent(new Renderer('gold', size, size, img));
        this.addComponent(new Physics({x: 0, y: 0}, {x: 0, y: 0}, {x: 0, y: 0}));
    }

    update(deltaTime) {
        const player = this.game.gameObjects.find((obj) => obj.tag === 'player');
        if (player && this.getComponent(Physics).isColliding(player.getComponent(Physics))) {
            this.game.won = true;
        }
    }
}

export default End;
