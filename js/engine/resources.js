// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  playerFront: new Image(),
  playerLeft: Array.from({ length: 4 }, () => new Image()),
  playerRight: Array.from({ length: 4 }, () => new Image()),
};

const loadImage = (src) => {
  const image = new Image();
  image.src = src;
  return image;
};

// Sprites follow resources/images/vilan/<name>/<left|right>/<name><Side>_<1-4>.png
const loadVilain = (name) => {
  const sprites = {};
  for (const side of ['left', 'right']) {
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
Images.star = loadImage('./resources/images/collectible/star.png');
Images.axe = loadImage('./resources/images/trowable/axe.png');
Images.checkpointInactive = loadImage('./resources/images/checkpoint/checkpointD.png');
Images.checkpointActive = loadImage('./resources/images/checkpoint/checkpointE.png');

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  jump: './resources/audio/jump.mp3', // The file path of the jump sound.
  collect: './resources/audio/collect.mp3', // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.playerFront.src = './resources/images/player/front/playerFront_1.png';
Images.playerLeft.forEach((image, index) => {
  image.src = `./resources/images/player/left/playerLeft_${index + 1}.png`;
});
Images.playerRight.forEach((image, index) => {
  image.src = `./resources/images/player/right/playerRight_${index + 1}.png`;
});
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
