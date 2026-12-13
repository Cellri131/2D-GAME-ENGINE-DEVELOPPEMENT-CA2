import Import from './Import.js';
import { Images } from '../engine/resources.js';
import Animation from '../engine/Animation.js';
import Animator from '../engine/Animator.js';
const { GameObject, Renderer, Physics } = Import;

class Vilain extends GameObject {
    // type is a key of Images.vilains (e.g. 'snake').
    constructor(x, y, size, type) {
        super(x, y);
        this.tag = 'enemy';
        const sprites = Images.vilains[type];
        const animator = new Animator('red', size, size);
        this.addComponent(animator);
        animator.addAnimation('left', new Animation('red', size, size, sprites.left, 6, false));
        animator.addAnimation('right', new Animation('red', size, size, sprites.right, 6, false));
        animator.setAnimation('left');
        this.addComponent(new Physics());
        this.direction = -1;
        this.speed = 20;
        this.health = 1;
        this.startX = x;
        this.maxDistance = size * 3;
    }

    update(deltaTime) {
        const phy = this.getComponent(Physics);
        const animator = this.getComponent(Animator);

        phy.velocity.x = this.direction * this.speed;
        animator.setAnimation(this.direction === -1 ? 'left' : 'right');

        const player = this.game.gameObjects.find((obj) => obj.tag === 'player');
        if (player && phy.isColliding(player.getComponent(Physics))) {
            player.collideWithEnemy();
        }

        const projectiles = this.game.gameObjects.filter((obj) => obj.tag === 'projectile');
        for (const p of projectiles) {
            if (phy.isColliding(p.getComponent(Physics))) {
                this.game.removeGameObject(p);
                this.health--;
                if (this.health <= 0) {
                    this.game.removeGameObject(this);
                }
            }
        }

        const previousBottom = this.y + this.getComponent(Renderer).height;
        super.update(deltaTime);

        const platforms = this.game.gameObjects.filter((obj) => obj.tag === 'platform');
        for (const platform of platforms) {
            const [left, right, top] = platform.getComponent(Physics).getBoundingBox();
            const [enemyLeft, enemyRight, , enemyBottom] = phy.getBoundingBox();
            if (enemyLeft < right && enemyRight > left && previousBottom <= top && enemyBottom > top) {
                this.y = top - this.getComponent(Renderer).height;
                phy.velocity.y = 0;
            }
        }

        if (this.x <= this.startX - this.maxDistance) {
            this.x = this.startX - this.maxDistance;
            this.direction = 1;
        } else if (this.x >= this.startX) {
            this.x = this.startX;
            this.direction = -1;
        }
    }
}

export default Vilain;
