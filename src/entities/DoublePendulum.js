import * as PIXI from 'pixi.js';
import { EVENTS } from "../core/events.js";
import { GameObject } from "../core/GameObject.js";

export default class DoublePendulum extends GameObject {
    constructor(app, scene) {
        super(app, scene);
        this.length1 = Math.round(app.screen.height / 3);
        this.length2 = Math.round(app.screen.height / 3);
        this.mass1 = 20;
        this.mass2 = 10;
        this.angle1 = Math.PI / 2;
        this.angle2 = Math.PI / (Math.random() * (2.1 - 1.9) + 1.9);
        this.angle1Velocity = 0;
        this.angle2Velocity = 0;
        this.cx = app.screen.width / 2;
        this.cy = app.screen.height - (this.length1 + this.length2 + 100);

        this.g = 1;
        this.px2 = -1;
        this.py2 = -1;

        this.x1;
        this.y1;
        this.x2;
        this.y2;

        this.trailGraphics = new PIXI.Graphics();
        scene.container.addChild(this.trailGraphics);

        this.pendulumGraphics = new PIXI.Graphics();
        scene.container.addChild(this.pendulumGraphics);

        this.titleText = new PIXI.Text({ text: 'PixiJS Boilerplate DEMO', style: { fontSize: 30, fill: 0xffffff } });
        this.titleText.x = this.cx;
        this.titleText.y = this.cy - 100;
        this.titleText.anchor.set(0.5, 0.5);
        scene.container.addChild(this.titleText);

        this.colours = [
            0xff0000,
            0xffff00,
            0x00ff00,
            0x00ffff,
            0x0000ff,
            0xff00ff,
        ];

        this.colourIndex = 0;
        this.startColor = this.colours[this.colourIndex];
        this.newColor = this.colours[this.colourIndex + 1];
        this.amt = 0;

        // Listen to the frame event to update and render the pendulum
        this.listen(EVENTS.FRAME, this.update, EVENTS.UPDATE);
        this.listen(EVENTS.FRAME, this.render, EVENTS.RENDER);
    }

    update({ app, deltaTime, frameCount }) {
        let num1 = -this.g * (2 * this.mass1 + this.mass2) * Math.sin(this.angle1);
        let num2 = -this.mass2 * this.g * Math.sin(this.angle1 - 2 * this.angle2);
        let num3 = -2 * Math.sin(this.angle1 - this.angle2) * this.mass2;
        let num4 = this.angle2Velocity * this.angle2Velocity * this.length2 + this.angle1Velocity * this.angle1Velocity * this.length1 * Math.cos(this.angle1 - this.angle2);
        let den = this.length1 * (2 * this.mass1 + this.mass2 - this.mass2 * Math.cos(2 * this.angle1 - 2 * this.angle2));
        let a1_a = (num1 + num2 + num3 * num4) / den;

        num1 = 2 * Math.sin(this.angle1 - this.angle2);
        num2 = (this.angle1Velocity * this.angle1Velocity * this.length1 * (this.mass1 + this.mass2));
        num3 = this.g * (this.mass1 + this.mass2) * Math.cos(this.angle1);
        num4 = this.angle2Velocity * this.angle2Velocity * this.length2 * this.mass2 * Math.cos(this.angle1 - this.angle2);
        den = this.length2 * (2 * this.mass1 + this.mass2 - this.mass2 * Math.cos(2 * this.angle1 - 2 * this.angle2));
        let a2_a = (num1 * (num2 + num3 + num4)) / den;

        this.x1 = this.length1 * Math.sin(this.angle1);
        this.y1 = this.length1 * Math.cos(this.angle1);

        this.x2 = this.x1 + this.length2 * Math.sin(this.angle2);
        this.y2 = this.y1 + this.length2 * Math.cos(this.angle2);

        this.angle1Velocity += a1_a;
        this.angle2Velocity += a2_a;

        const limit = 0.09;
        if (Math.abs(this.angle1Velocity) > limit && Math.abs(this.angle2Velocity) > limit) {
            this.angle1Velocity *= 0.99;
            this.angle2Velocity *= 0.99;
        }

        this.angle1 += this.angle1Velocity;
        this.angle2 += this.angle2Velocity;
    }

    render({ app, deltaTime, frameCount }) {
        const rainbow = this.lerpColor(this.startColor, this.newColor, this.amt);
        this.amt += 0.01;

        if (this.amt >= 1) {
            this.amt = 0.0;
            this.colourIndex++;
            if (this.colourIndex === this.colours.length) this.colourIndex = 0;
            this.startColor = this.colours[this.colourIndex];
            this.newColor = this.colours[this.colourIndex === this.colours.length - 1 ? 0 : this.colourIndex + 1];
        }

        if (!this.trailPoints) {
            this.trailPoints = [];
        }

        if (frameCount > 1 && this.px2 !== -1 && this.py2 !== -1) {
            this.trailPoints.push({
                x1: this.cx + this.px2,
                y1: this.cy + this.py2,
                x2: this.cx + this.x2,
                y2: this.cy + this.y2,
                color: rainbow
            });
        }

        if (this.trailPoints.length > 500) {
            this.trailPoints.shift();
        }

        this.trailGraphics.clear();
        this.pendulumGraphics.clear();

        this.trailPoints.forEach(point => {
            this.trailGraphics
                .moveTo(point.x1, point.y1)
                .lineTo(point.x2, point.y2)
                .stroke({ color: point.color, width: 1 });
        });

        this.pendulumGraphics
            .moveTo(this.cx, this.cy)
            .lineTo(this.cx + this.x1, this.cy + this.y1)
            .stroke({ color: 0x000000, width: 3 })

            .moveTo(this.cx + this.x1, this.cy + this.y1)
            .lineTo(this.cx + this.x2, this.cy + this.y2)
            .stroke({ color: 0x000000, width: 3 })

            .circle(this.cx + this.x1, this.cy + this.y1, this.mass1 / 2)
            .fill(0xffffff)

            .circle(this.cx + this.x2, this.cy + this.y2, this.mass2 * 1.5 / 2)
            .fill(0xffffff);

        this.titleText.style.fill = rainbow;

        this.px2 = this.x2;
        this.py2 = this.y2;
    }

    lerpColor(color1, color2, amt) {
        const r1 = (color1 >> 16) & 0xff;
        const g1 = (color1 >> 8) & 0xff;
        const b1 = color1 & 0xff;
        const r2 = (color2 >> 16) & 0xff;
        const g2 = (color2 >> 8) & 0xff;
        const b2 = color2 & 0xff;
        const r = Math.round(r1 + (r2 - r1) * amt);
        const g = Math.round(g1 + (g2 - g1) * amt);
        const b = Math.round(b1 + (b2 - b1) * amt);
        return (r << 16) | (g << 8) | b;
    }
}
