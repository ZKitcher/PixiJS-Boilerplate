import * as PIXI from 'pixi.js';
import { GameObject } from "./GameObject.js";

export default class Scene extends GameObject {
    constructor(app) {
        super(app);
        this.objects = [];
        this.container = new PIXI.Container();
        app.stage.addChild(this.container);
    }

    add(obj) {
        this.objects.push(obj);
        if (obj.sprite) {
            this.container.addChild(obj.sprite);
        }
        if (obj.graphics) {
            this.container.addChild(obj.graphics);
        }
        if (obj.trailGraphics) {
            this.container.addChild(obj.trailGraphics);
        }
        if (obj.pendulumGraphics) {
            this.container.addChild(obj.pendulumGraphics);
        }
        if (obj.titleText) {
            this.container.addChild(obj.titleText);
        }
        return obj;
    }

    destroy() {
        super.destroy();

        for (const obj of this.objects) {
            obj.destroy?.();
        }

        this.objects = [];
        this.app.stage.removeChild(this.container);
    }
}