import Import from './Import.js';
const { GameObject, Renderer, Physics } = Import;

class projectile extends GameObject 
{
    constructor(x, y, direction, w, h, img) {
        super(x, y);
        this.addComponent(new Physics({x: 120 * direction, y: 0},{x: 0, y: 0},{x: 0, y: 0}));
        this.addComponent(new Renderer('green', w, h, img));
        this.tag = 'projectile';
        this.startX = x;
        this.maxDistance = 4 * 16;
    }

    update(deltaTime) 
    {
        const remaining = this.maxDistance - Math.abs(this.x - this.startX);
        if (remaining <= 0) {
            this.game.removeGameObject(this);
            return;
        }
        const speed = Math.abs(this.getComponent(Physics).velocity.x);
        super.update(Math.min(deltaTime, remaining / speed));
    }

}

export default projectile;