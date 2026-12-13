// This class depends on the Camera, which is a separate module and needs to be imported.
import Camera from './camera.js';

// The Game class is responsible for setting up and managing the main game loop.
class Game {
  // The constructor initializes a new instance of the Game class.
  constructor(canvasId) {
    // The canvas HTML element where the game will be drawn.
    this.canvas = document.getElementById(canvasId);
    // The 2D rendering context for the canvas, which is used for drawing.
    this.ctx = this.canvas.getContext('2d');
    // An array to hold all the game objects that are currently in the game.
    this.gameObjects = [];
    // An array to hold game objects that are marked to be removed from the game.
    this.gameObjectsToRemove = [];
    // The time at which the last frame was rendered.
    this.lastFrameTime = 0;
    // The amount of time that passed between the last frame and the current frame.
    this.deltaTime = 0;
    // Keep a square logical viewport while CSS scales it to fit the window.
    this.canvas.width = 620;
    this.canvas.height = 620;
    this.zoom = 1;
    this.ctx.imageSmoothingEnabled = false;
    // Instantiate a new camera without a target and with dimensions equal to the canvas size.
    this.camera = new Camera(null, this.canvas.width, this.canvas.height);
    this.pause = false;
  }

  // Resizes the canvas to a world size (in world units) drawn at the given zoom.
  setViewport(worldWidth, worldHeight, zoom) {
    this.zoom = zoom;
    this.canvas.width = worldWidth * zoom;
    this.canvas.height = worldHeight * zoom;
    this.ctx.imageSmoothingEnabled = false;
    this.camera.width = worldWidth;
    this.camera.height = worldHeight;
  }

  hide(event) {
        this.pause = !this.pause;
        if (!this.pause) {
            this.lastFrameTime = performance.now();
        }
    }
  // This method starts the game loop.
  start() {
    this.isRunning = true;
    this.lastFrameTime = performance.now();
    requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
  }

  // The main game loop, which is called once per frame.
  gameLoop(currentFrameTime) {
    if (!this.isRunning) return;
    // Calculate the time passed since the last frame.
    this.deltaTime = Math.min((currentFrameTime - this.lastFrameTime) / 1000, 0.05);
    // Update the last frame time.
    this.lastFrameTime = currentFrameTime;

    // Update all game objects and the camera.
    this.update();
    this.camera.update();
    // Draw the game objects on the canvas.
    this.draw();

    // Request the next animation frame, which will call this method again.
    requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
  }
  // This method updates all the game objects.
  update() {
    // Call each game object's update method with the delta time.
    for (const gameObject of this.gameObjects) {
      gameObject.update(this.deltaTime);
    }
    // Filter out game objects that are marked for removal.
    this.gameObjects = this.gameObjects.filter(obj => !this.gameObjectsToRemove.includes(obj));
    // Clear the list of game objects to remove.
    this.gameObjectsToRemove = [];
  }

  // This method draws all the game objects on the canvas.
  draw() {
    // Paint the in-game sky background.
    this.ctx.fillStyle = 'skyblue';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Save the current state of the canvas and the context.
    this.ctx.save();
    this.ctx.scale(this.zoom, this.zoom);
    // Translate the canvas by the negative of the camera's position. This makes the camera follow its target.
    this.ctx.translate(-this.camera.x, -this.camera.y);

    // Draw each game object on the canvas.
    for (const gameObject of this.gameObjects) {
      gameObject.draw(this.ctx);
    }

    // Restore the canvas and context to their state before the camera translation.
    this.ctx.restore();
  }

  // This method adds a game object to the game.
  addGameObject(gameObject) {
    // Set the game object's game property to this game instance.
    gameObject.game = this;
    // Add the game object to the array of game objects.
    this.gameObjects.push(gameObject);
  }

  // This method marks a game object for removal from the game.
  removeGameObject(gameObject) {
    // Add the game object to the array of game objects to remove.
    this.gameObjectsToRemove.push(gameObject);
  }

  // This method resets the game to its initial state and then restarts it.
  reset() {
    // Stop the game.
    this.isRunning = false;

    // Reset all game objects that have a reset method.
    for (const gameObject of this.gameObjects) {
      if (gameObject.reset) {
        gameObject.reset();
      }
    }

    // Restart the game.
    this.start();
  }
}

// The Game class is then exported as the default export of this module.
export default Game;
