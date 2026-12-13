import Import from './Import.js';
const { GameObject, Renderer, Input, Physics, ParticleSystem } = Import;
import { Images } from '../engine/resources.js';
import Animation from '../engine/Animation.js';
import Animator from '../engine/Animator.js';
import Projectile from './projectile.js';

class Player extends GameObject 
{
    constructor(x,y) {
        super(x,y);
        this.width = 16;
        this.height = 24;
        const animator = new Animator('blue', this.width, this.height);
        this.addComponent(animator);
        animator.addAnimation('idle', new Animation('blue', this.width, this.height, [Images.playerFront], 8, false));
        animator.addAnimation('left', new Animation('blue', this.width, this.height, Images.playerLeft, 8, false));
        animator.addAnimation('right', new Animation('blue', this.width, this.height, Images.playerRight, 8, false));
        animator.setAnimation('idle');
        this.addComponent(new Input());
        this.addComponent(new Physics({x: 0, y: 0},{x: 0, y: 0}));
        this.direction = -1;

        this.isOnPlatform = false;
        this.jumpStrength = 300;
        this.isJumping = false;
        this.jumpTime = 1;
        this.jumpTimer = 0;
        this.score = 0;
        this.lives = 3;
        this.tag = 'player';
        this.lastStart = {x: x, y: y};
    }

    update(deltaTime) {
        const input = this.getComponent(Input);
        const physics = this.getComponent(Physics);
        const renderer = this.getComponent(Renderer);
        const animator = this.getComponent(Animator);
        if(input.isKeyDown("ArrowLeft")) {
            physics.velocity.x = -100;
            this.direction = -1;
            animator.setAnimation('left');
        }
        else if(input.isKeyDown("ArrowRight")) {
            physics.velocity.x = 100;
            this.direction = 1;
            animator.setAnimation('right');
        }
        else {
            physics.velocity.x = 0;
            animator.setAnimation('idle');
        }

        if(input.isKeyDown("Space") && this.isJumping === false) {
            this.startJump();
        }
        if(this.isJumping)
            this.updateJump(deltaTime);

        if(input.isKeyDown("Enter")) {
            this.fire();
        }

        if(input.isKeyDown("E"))
        {
            this.translate();
        }

        const platforms = this.game.gameObjects.filter((obj) => obj.tag === "platform");

        for(const p of platforms) {
            const platformPhysics = p.getComponent(Physics);
            if (platformPhysics && physics.velocity.y > 0 && physics.isColliding(platformPhysics)) {
                // console.log("Colliding with platform");
                physics.velocity.y = 0;
                physics.acceleration.y = 0;
                this.y = p.y - renderer.height;
                this.isOnPlatform = true;
            }
        }
        this.checkCollectibles();
        super.update(deltaTime);
        this.resolveWalls();
    }

    // Walls are solid on every side: push the player out along the axis of least overlap.
    resolveWalls() {
        const physics = this.getComponent(Physics);
        const walls = this.game.gameObjects.filter((obj) => obj.tag === "wall");
        for (const wall of walls) {
            const wallPhysics = wall.getComponent(Physics);
            if (!physics.isColliding(wallPhysics)) continue;
            const [left, right, top, bottom] = physics.getBoundingBox();
            const [wLeft, wRight, wTop, wBottom] = wallPhysics.getBoundingBox();
            const pushes = [
                { axis: 'x', depth: right - wLeft, value: wLeft - this.width },
                { axis: 'x', depth: wRight - left, value: wRight },
                { axis: 'y', depth: bottom - wTop, value: wTop - this.height },
                { axis: 'y', depth: wBottom - top, value: wBottom }
            ];
            const push = pushes.reduce((a, b) => (b.depth < a.depth ? b : a));
            if (push.axis === 'x') {
                this[push.axis] = push.value;
            } else {
                this.y = push.value;
                if (push.value < wTop) {
                    this.isOnPlatform = true;
                }
                physics.velocity.y = 0;
            }
        }
    }

    checkCollectibles() {
        const physics = this.getComponent(Physics);
        let collectibles = this.game.gameObjects.filter((obj) => obj.tag === "collectible");
        for(const c of collectibles) {
            if(physics.isColliding(c.getComponent(Physics))) {
                let ps = new ParticleSystem(c.x, c.y, 'blue', 20, 1, 0.5);
                this.game.addGameObject(ps);
                this.game.removeGameObject(c);
            }
        }
    }

    startJump() {
        if(this.isOnPlatform) {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpStrength;
            this.isOnPlatform = false;
        }
        
    }

    updateJump(deltaTime) {
        this.jumpTimer -= deltaTime;
        if(this.jumpTimer < 0 || this.getComponent(Physics).velocity.y > 0) {
            this.isJumping = false;
        }
        this.isJumping = false;
    }

    setCheckpoint(checkpoint) {
        this.lastStart = {x: checkpoint.x, y: checkpoint.y};
    }

    fire() {
        let rend = this.getComponent(Renderer);
        let x = this.x + rend.width/2;
        let y = this.y + rend.height/2;
        let p = new Projectile(x, y, this.direction, 25, 25, Images.projectile);
        this.game.addGameObject(p);
        this.fireCount = this.fireCooldown;
    }

    collideWithEnemy(enemy) {
        this.lives = Math.max(0, this.lives - 1);
        this.x = this.lastStart.x;
        this.y = this.lastStart.y;
        // if(this.lives <= 0) {
        //     Debugger.log("Player has died");
        //     this.game.removeGameObject(this);
        // }
    }
}

export default Player;
