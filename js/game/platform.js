import Import from './Import.js';
const { GameObject, Renderer, Physics, HorizontalTileRenderer } = Import;

class Platform extends GameObject 
{
    constructor(x, y, w, h, color, img, bounds = null) {
        super(x, y);
        this.addComponent(new HorizontalTileRenderer(color, w, h, img));
        this.addComponent(new Physics({x: 0, y: 0},{x: 0, y: 0},{x: 0, y: 0}, bounds));
        this.tag = 'platform';
    }
}

export default Platform;