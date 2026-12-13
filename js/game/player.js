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
        this.jumpStrength = 160;
        this.isJumping = false;
        this.jumpTime = 1;
        this.jumpTimer = 0;
        this.score = 0;
        this.lives = 3;
        this.tag = 'player';
        this.lastStart = {x: x, y: y};
        this.firePressed = false;
    }

    update(deltaTime) {
        const input = this.getComponent(Input);
        const physics = this.getComponent(Physics);
        const animator = this.getComponent(Animator);
        const solids = this.game.gameObjects.filter((obj) => obj.tag === "platform" || obj.tag === "wall");
        this.resolveOverlaps(solids);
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

        const firePressed = input.isKeyDown("Enter");
        if(firePressed && !this.firePressed) {
            this.fire();
        }
        this.firePressed = firePressed;

        const previousX = this.x;
        const previousY = this.y;
        super.update(deltaTime);
        const targetX = this.x;
        const targetY = this.y;
        this.x = targetX;
        this.y = previousY;

        for (const solid of solids) {
            const [left, right, top, bottom] = solid.getComponent(Physics).getBoundingBox();
            if (this.y >= bottom || this.y + this.height <= top) continue;
            if (previousX + this.width <= left && this.x + this.width > left) {
                this.x = left - this.width;
            } else if (previousX >= right && this.x < right) {
                this.x = right;
            }
        }

        this.y = targetY;
        this.isOnPlatform = false;
        for (const solid of solids) {
            const [left, right, top, bottom] = solid.getComponent(Physics).getBoundingBox();
            if (this.x >= right || this.x + this.width <= left) continue;
            if (previousY + this.height <= top && this.y + this.height > top) {
                this.y = top - this.height;
                physics.velocity.y = 0;
                this.isOnPlatform = true;
            } else if (previousY >= bottom && this.y < bottom) {
                this.y = bottom;
                physics.velocity.y = 0;
            }
        }
        if (this.y < 0) {
            this.y = 0;
            physics.velocity.y = Math.max(0, physics.velocity.y);
        }
        this.checkCollectibles();
    }

    // A world change can put the player inside a newly appearing solid.
    resolveOverlaps(solids) {
        const physics = this.getComponent(Physics);
        for (const solid of solids) {
            const other = solid.getComponent(Physics);
            if (!physics.isColliding(other)) continue;
            const [left, right, top, bottom] = physics.getBoundingBox();
            const [wLeft, wRight, wTop, wBottom] = other.getBoundingBox();
            const pushes = [
                { axis: 'x', depth: right - wLeft, value: wLeft - this.width },
                { axis: 'x', depth: wRight - left, value: wRight },
                { axis: 'y', depth: bottom - wTop, value: wTop - this.height },
                { axis: 'y', depth: wBottom - top, value: wBottom }
            ].filter((push) => push.axis !== 'y' || push.value >= 0);
            const push = pushes.reduce((a, b) => (b.depth < a.depth ? b : a));
            if (push.axis === 'x') {
                this.x = push.value;
            } else {
                this.y = push.value;
                if (push.value < wTop) this.isOnPlatform = true;
                physics.velocity.y = 0;
            }
        }
    }

    checkCollectibles() {
        const physics = this.getComponent(Physics);
        let collectibles = this.game.gameObjects.filter((obj) => obj.tag === "collectible");
        for(const c of collectibles) {
            if(physics.isColliding(c.getComponent(Physics))) {
                if (c.starId !== undefined) this.game.collectStar(c);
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
        this.lastStart = {x: checkpoint.x, y: checkpoint.y + checkpoint.height - this.height};
    }

    fire() {
        let rend = this.getComponent(Renderer);
        let x = this.x + rend.width/2;
        let y = this.y + rend.height/2;
        let p = new Projectile(x, y, this.direction, 16, 16, Images.axe);
        this.game.addGameObject(p);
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
