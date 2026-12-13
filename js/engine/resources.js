// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  playerFront: new Image(),
  playerLeft: Array.from({ length: 4 }, () => new Image()),
  playerRight: Array.from({ length: 4 }, () => new Image()),
  enemy: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  tile: new Image(), // The Image instance for the tile.
  checkpoint: new Image(), // The Image instance for the checkpoint.
  projectile: new Image()
};

const loadImage = (src) => {
  const image = new Image();
  image.src = src;
  return image;
};

// for player and vilan sprite
// Sprites follow resources/images/<folder>/<name>/<front|back|left|right>/<name><Side>_<1-4>.png
const loadVilain = (name) => {
  const sprites = {};
  for (const side of ['front', 'back', 'left', 'right']) {
    const file = `${name}${side[0].toUpperCase()}${side.slice(1)}`;
    sprites[side] = [1, 2, 3, 4].map((n) => loadImage(`./resources/images/vilan/${name}/${side}/${file}_${n}.png`));
  }
  return sprites;
};

Images.start = loadImage('./resources/images/start.png');
Images.end = loadImage('./resources/images/end.png');
Images.ground = loadImage('./resources/images/ground/ground.png');
Images.wall = loadImage('./resources/images/wall/wall.png');
Images.water = [1, 2, 3, 4].map((n) => loadImage(`./resources/images/water/water${n}.png`));
Images.vilains = { snake: loadVilain('snake') };

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  jump: './resources/audio/jump.mp3', // The file path of the jump sound.
  collect: './resources/audio/collect.mp3', // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/front/playerFront_1.png';
Images.playerFront.src = './resources/images/player/front/playerFront_1.png';
Images.playerLeft.forEach((image, index) => {
  image.src = `./resources/images/player/left/playerLeft_${index + 1}.png`;
});
Images.playerRight.forEach((image, index) => {
  image.src = `./resources/images/player/right/playerRight_${index + 1}.png`;
});


Images.tile.src = './resources/images/tilte/GrassCliffMid.png';
// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/enemy.png'; // Update the image path
Images.collectible.src = "./resources/images/collectible/bluePot.png";
Images.checkpoint.src = "./resources/images/checkpoint/checkpoint.png";
Images.projectile.src = "./resources/images/projectile/projectile.png";
// Images.wall.src = "./resources/images/wall/wall.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
