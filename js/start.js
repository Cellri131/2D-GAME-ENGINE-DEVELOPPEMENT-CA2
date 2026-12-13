// Import the Level class from './game/level.js'.
import Level from './game/level.js';
import Menu from './game/menu.js';
import "./polaroid.js";


// Create a new instance of the Level class with 'gameCanvas' as the canvas ID.
const game = new Menu('gameCanvas');

// Start the game by calling the start method of the Level instance.
game.start();

document.onvisibilitychange = async (evt) => {
    game.hide();

};