import * as PIXI from 'pixi.js';
import { buttonListeners } from "./core/buttonListeners.js";
import { runLoop } from "./core/loop.js";
import { SceneManager } from "./core/SceneManager.js";
import MainScene from "./scenes/MainScene.js";

const app = new PIXI.Application();

await app.init({
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: 0x333333,
    antialias: true,
});

document.body.appendChild(app.canvas);

SceneManager.set(new MainScene(app));

runLoop(app);
buttonListeners(app);
