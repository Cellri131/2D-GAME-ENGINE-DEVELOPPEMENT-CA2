import Button from './button.js';
import Import from './Import.js';
const { GameObject, Camera, Game } = Import;

class Menu extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
        const x = Math.max(0, (this.canvas.width - 100) / 2);
        const y = Math.max(0, (this.canvas.height - 40) / 2);
        const strt = new Button(x, y, 100, 40, "yellow", "Start");
        this.startButton = strt;
        this.addGameObject(strt);
    }
}

export default Menu;