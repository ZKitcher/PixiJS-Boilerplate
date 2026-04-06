import { CONFIG } from "../CONFIG.js";
import { emit } from "./events.js";

let paused = false;
let frameCount = 0;
let lastEmitTime = 0;
const TARGET_FPS = CONFIG.FPS;
let EMIT_INTERVAL = 1000 / TARGET_FPS;

export const setPaused = (v) => paused = v;
export const isPaused = () => paused;

let accumulator = 0;
const STEP = 1000 / TARGET_FPS;

export const runLoop = (app) => {
    app.ticker.add((ticker) => {
        if (isPaused()) return;

        accumulator += ticker.deltaMS;

        while (accumulator >= STEP) {
            frameCount++;

            emit('frame', {
                app,
                deltaTime: STEP,
                frameCount
            });

            accumulator -= STEP;
        }
    });
};