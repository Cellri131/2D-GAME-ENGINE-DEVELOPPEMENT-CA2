import Import from './Import.js';
const { GameObject, Renderer, Physics, HorizontalTileRenderer } = Import;

class Platform extends GameObject 
{
    constructor(x, y, w, h, color, img) {
        super(x, y);
        this.addComponent(new HorizontalTileRenderer(color, w, h, img));
        this.addComponent(new Physics({x: 0, y: 0},{x: 0, y: 0},{x: 0, y: 0}));
        this.tag = 'platform';
    }
}

export default Platform;