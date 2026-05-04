export class ObjectPool {
    constructor(factoryFn, initialSize) {
        this.pool = new Array(initialSize);
        this.activeCount = 0;
        
        for (let i = 0; i < initialSize; i++) {
            this.pool[i] = factoryFn();
            this.pool[i]._active = false;
        }
    }

    acquire() {
        // Tìm object chưa được sử dụng
        for (let i = 0; i < this.pool.length; i++) {
            if (!this.pool[i]._active) {
                this.pool[i]._active = true;
                this.activeCount++;
                return this.pool[i];
            }
        }
        console.warn("ObjectPool cạn kiệt! Cần tăng initialSize.");
        return null; // Ép strict: Không tự động phình to mảng lúc runtime
    }

    release(obj) {
        if (obj._active) {
            obj._active = false;
            this.activeCount--;
        }
    }
}