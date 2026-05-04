export class ShieldSystem {
    constructor(car) {
        this.car = car;
        this.active = false;
        this.timer = 0;
        this.perfectWindow = 250; // 250ms đầu tiên là Perfect Block
    }

    activate() {
        this.active = true;
        this.timer = 2000; // Khiên trụ được 2 giây
        window.EventBus.emit('SHIELD_ON', { carId: this.car.id });
    }

    update(dt) {
        if (!this.active) return;
        this.timer -= dt;
        if (this.timer <= 0) this.active = false;
    }

    // Trả về true nếu chặn thành công
    tryDeflect(sourceVelocity) {
        if (!this.active) return false;

        if (this.timer > (2000 - this.perfectWindow)) {
            // PERFECT BLOCK! Phản đòn
            window.EventBus.emit('PERFECT_BLOCK', { carId: this.car.id });
            this.car.nitroAmount = Math.min(100, this.car.nitroAmount + 30); // Tặng Nitro
        } else {
            // NORMAL BLOCK
            window.EventBus.emit('NORMAL_BLOCK', { carId: this.car.id });
        }
        
        this.active = false; // Khiên vỡ sau 1 hit
        return true; 
    }
}