import * as PIXI from 'pixi.js';
import { EVENTS, on } from './events.js';

export default class Background {
    constructor(app, scene) {
        this.app = app;

        this.graphics = new PIXI.Graphics();
        scene.container.addChild(this.graphics);

        this.fpsText = new PIXI.Text({
            x: app.screen.width - 10,
            y: 10,
            text: '',
            style: { fontSize: 12, fill: 0xffffff }
        });
        this.fpsText.anchor.set(1, 0);
        scene.container.addChild(this.fpsText);

        on(EVENTS.FRAME, this.render.bind(this), 0); // run before all other listeners
    }

    render({ app }) {
        this.graphics.clear();
        this.graphics.fill(0x333333).rect(0, 0, app.screen.width, app.screen.height);

        this.fpsText.text = Math.round(app.ticker.FPS).toString();
    }
}
