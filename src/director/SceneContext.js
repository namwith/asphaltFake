export class SceneContext {
    constructor() {
        this.speed = 0;
        this.isStunned = false;
        this.isDrifting = false;
        this.density = 0;
        this.hasImpact = false;
    }

    // Đọc trạng thái từ Frame hiện tại
    update(frame, focusCarId) {
        let target = frame.cars[focusCarId];
        this.speed = Math.hypot(target.vx, target.vy);
        this.isStunned = target.state === 1; // Giả sử 1 là STUNNED
        this.isDrifting = target.slipstreamIntensity > 0; // Tạm mượn biến để đánh giá
        
        this.density = 0;
        for (let i = 0; i < frame.cars.length; i++) {
            if (i === focusCarId) continue;
            let other = frame.cars[i];
            let distSq = (target.x - other.x)**2 + (target.y - other.y)**2;
            if (distSq < 20000) this.density++;
        }
    }
}