export class ReplaySystem {
    constructor(buffer) {
        this.buffer = buffer;
        this.active = false;
        
        this.startTick = 0;
        this.endTick = 0;
        this.currentTick = 0;
        
        this.playbackSpeed = 0.3; // Tua chậm 30%
        this.accumulator = 0;
    }

    start(eventTick, preDuration = 30, postDuration = 45) {
        this.active = true;
        this.startTick = eventTick - preDuration;
        this.endTick = eventTick + postDuration;
        this.currentTick = this.startTick;
        this.accumulator = 0;
    }

    update(dt) {
        if (!this.active) return null;

        // Cập nhật thời gian theo tốc độ tua chậm
        this.accumulator += dt * this.playbackSpeed;
        
        // Khớp với Fixed Timestep của hệ thống
        while (this.accumulator >= 16.666) {
            this.currentTick++;
            this.accumulator -= 16.666;

            if (this.currentTick >= this.endTick) {
                this.active = false;
                return null;
            }
        }

        return this.buffer.get(this.currentTick);
    }
}