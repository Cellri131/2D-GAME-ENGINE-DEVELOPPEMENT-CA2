// all the import needed from the GE, call him and say 
// const { X1, X2, ... } = Import;
// in the const say what you need to import

// import Animation from '../engine/Animation.js';
import Confiner from '../engine/confiner.js';
import Game from '../engine/game.js';
import GameObject from '../engine/gameobject.js';
import Input from '../engine/input.js';
import Physics from '../engine/physics.js';
import Renderer from '../engine/renderer.js';
import HorizontalTileRenderer from '../engine/horizontalTileRenderer.js';
import Camera from '../engine/camera.js';
import Component from '../engine/component.js';
import Particle from '../engine/particle.js';
import ParticleSystem from '../engine/particlesystem.js';
import UI from '../engine/ui.js';
//import Image from '../engine/resources.image.js';
// import Variable from '../engine/Variable.js';





export default {
    Confiner,
    Game,
    GameObject,
    Input,
    Physics,
    Renderer,
    HorizontalTileRenderer,
    Camera,
    Component,
    Particle,
    ParticleSystem,
    UI
};
