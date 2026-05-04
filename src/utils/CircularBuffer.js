export class CircularBuffer {
    constructor(size, factoryFn) {
        this.size = size;
        this.buffer = new Array(size);
        for (let i = 0; i < size; i++) {
            this.buffer[i] = factoryFn();
        }
    }

    // Ghi đè liên tục, O(1)
    set(tick, dataFn) {
        let index = tick % this.size;
        dataFn(this.buffer[index]); // Mutate object có sẵn, không gán reference mới
        this.buffer[index].tick = tick;
    }

    get(tick) {
        let item = this.buffer[tick % this.size];
        return item.tick === tick ? item : null;
    }
}