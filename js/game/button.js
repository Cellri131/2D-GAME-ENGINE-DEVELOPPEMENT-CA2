import Import from './Import.js';
const { GameObject, Renderer, Physics } = Import;
import Level from './level.js';

class Button extends GameObject
{
    constructor(x, y, w, h, col, texte)
    {
        super(x, y);
        this.w = w;
        this.h = h;
        this.col = col;
        this.text = texte;
        this.addComponent(new Renderer());
        this.handler = this.click.bind(this);
        document.addEventListener('click', this.handler);
    }
    click(event)
    {
        let rect = this.game.canvas.getBoundingClientRect();
        let width = this.w;
        let height = this.h;
        let clientX = (event.clientX - rect.left) * this.game.canvas.width / rect.width;
        let clientY = (event.clientY - rect.top) * this.game.canvas.height / rect.height;

        if(clientX > this.x && clientX <= this.x + width &&
           clientY > this.y && clientY <= this.y + height
        )
        {
            if(this.text==="Start")
            {
                document.removeEventListener('click', this.handler);
                this.game.isRunning = false;
                const canvasId = this.game.canvas.id;
                Promise.all(['./resources/levels/map1.data', './resources/levels/map1N.data']
                    .map((url) => fetch(url).then((response) => response.text())))
                    .then((mapTexts) => new Level(canvasId, mapTexts).start());
            }
        }
    }
    
    draw(ctx) 
    {
        ctx.fillStyle = this.col;
        ctx.fillRect(this.game.camera.x + this.x, this.game.camera.y + this.y, this.w, this.h);
        ctx.textAlign = "center";
        ctx.font = "20px Arial";
        ctx.fillStyle = "black";
        ctx.fillText(this.text, this.game.camera.x + this.x + this.w/2, this.game.camera.y + this.y + 15);
    }
}

export default Button;