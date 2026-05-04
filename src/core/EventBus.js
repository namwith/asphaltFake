export class EventBus {
    constructor() {
        this.listeners = new Map(); // Dùng Map thay vì Object để lookup nhanh
    }

    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    off(event, callback) {
        if (!this.listeners.has(event)) return;
        let callbacks = this.listeners.get(event);
        let idx = callbacks.indexOf(callback);
        if (idx !== -1) {
            // Swap and pop để tránh dồn mảng O(N) và không GC
            callbacks[idx] = callbacks[callbacks.length - 1];
            callbacks.pop();
        }
    }

    emit(event, data) {
        let callbacks = this.listeners.get(event);
        if (callbacks) {
            for (let i = 0; i < callbacks.length; i++) {
                callbacks[i](data);
            }
        }
    }
}