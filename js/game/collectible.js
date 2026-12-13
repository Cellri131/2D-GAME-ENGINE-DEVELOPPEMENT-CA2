import Import from './Import.js';
const { GameObject, Renderer, Physics } = Import;

class Collectible extends GameObject {
    constructor(x, y, w, h, color, img=null) {
        super(x, y);
        this.addComponent(new Renderer(color, w, h, img));
        this.addComponent(new Physics({x: 0, y: 0}, {x: 0, y: 0}, {x: 0, y: 0}));

        this.tag = "collectible";
    }

    update(deltaTime) {
        this.timer += deltaTime;
        if(this.timer > this.moveTime)
        super.update(deltaTime);

    }
}

export default Collectible;