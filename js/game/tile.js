import Import from './Import.js';
import Animation from '../engine/Animation.js';
import Animator from '../engine/Animator.js';
const { GameObject, Renderer, Physics } = Import;

// A static map block. Pass an array of images to animate it.
class Tile extends GameObject {
    constructor(x, y, size, tag, img, solid = false) {
        super(x, y);
        this.tag = tag;
        if (Array.isArray(img)) {
            const animator = new Animator('blue', size, size);
            this.addComponent(animator);
            animator.addAnimation('loop', new Animation('blue', size, size, img, 4, false));
            animator.setAnimation('loop');
        } else {
            this.addComponent(new Renderer('gray', size, size, img));
        }
        if (solid) {
            this.addComponent(new Physics({x: 0, y: 0}, {x: 0, y: 0}, {x: 0, y: 0}));
        }
    }
}

export default Tile;
