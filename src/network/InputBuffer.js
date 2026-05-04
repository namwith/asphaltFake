import { CircularBuffer } from '../utils/CircularBuffer.js';

export class InputBuffer {
    constructor(historySize) {
        // Factory tạo object Input rỗng
        this.buffer = new CircularBuffer(historySize, () => ({
            tick: 0, up: false, down: false, left: false, right: false, drift: false, nitro: false
        }));
    }

    saveInput(tick, currentInput) {
        this.buffer.set(tick, (storedInput) => {
            storedInput.up = currentInput.up;
            storedInput.down = currentInput.down;
            storedInput.left = currentInput.left;
            storedInput.right = currentInput.right;
            storedInput.drift = currentInput.drift;
            storedInput.nitro = currentInput.nitro;
        });
    }

    getInput(tick) {
        return this.buffer.get(tick);
    }
}