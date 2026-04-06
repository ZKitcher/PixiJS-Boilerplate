import { emit, EVENTS } from "./events.js";

export const buttonListeners = (app) => {
    const canvas = app.canvas;
    let mouseDown = false;

    const keyPressed = (event) => {
        emit(EVENTS.KEY_PRESSED, {
            app,
            key: event.key,
            keyCode: event.keyCode
        });
    };

    const keyReleased = (event) => {
        emit(EVENTS.KEY_RELEASED, {
            app,
            key: event.key,
            keyCode: event.keyCode
        });
    };

    const mousePressed = (event) => {
        mouseDown = true;
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        emit(EVENTS.MOUSE_DOWN, {
            app,
            x,
            y,
            button: event.button
        });
    };

    const mouseReleased = (event) => {
        mouseDown = false;
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        emit(EVENTS.MOUSE_UP, {
            app,
            x,
            y,
            button: event.button
        });
    };

    const mouseMoved = (event) => {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        emit(EVENTS.MOUSE_MOVED, {
            app,
            x,
            y
        });
        if (mouseDown) {
            emit(EVENTS.MOUSE_DRAGGED, {
                app,
                x,
                y,
                button: event.button
            });
        }
    };

    window.addEventListener('keydown', keyPressed);
    window.addEventListener('keyup', keyReleased);
    canvas.addEventListener('mousedown', mousePressed);
    canvas.addEventListener('mouseup', mouseReleased);
    canvas.addEventListener('mousemove', mouseMoved);
};