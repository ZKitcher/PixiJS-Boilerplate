import { CONFIG } from '../CONFIG.js';
import Background from '../core/Background.js';
import { EVENTS, on } from '../core/events.js';
import { isPaused, setPaused } from '../core/loop.js';
import Scene from '../core/Scene.js';
import DoublePendulum from '../entities/DoublePendulum.js';
import KEYCODE from '../utility/KeyCode.js';

export default class MainScene extends Scene {
    constructor(app) {
        super(app);

        this.add(new Background(app, this));
        this.add(new DoublePendulum(app, this));

        on(EVENTS.KEY_PRESSED, ({ keyCode }) => {
            if (keyCode === CONFIG.PAUSE_KEY) {
                setPaused(!isPaused());
            }
        });
    }
}