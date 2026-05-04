// src/director/ShotScoring.js
export class ShotScoring {
    // Trả về điểm số của góc BUMPER
    static evalBumper(ctx) {
        let score = 50 + (ctx.speed * 100);
        if (ctx.isStunned) score -= 200; // Tránh chóng mặt
        if (ctx.density > 1) score -= 50;  // Tránh bị che khuất
        return score;
    }

    // Trả về điểm số của góc SIDE
    static evalSide(ctx) {
        let score = 40;
        if (ctx.isDrifting) score += 80; // Cực đẹp khi Drift
        if (ctx.hasImpact) score += 100; // Thấy rõ tia lửa va chạm
        return score;
    }

    // Trả về điểm số của góc DRONE
    static evalDrone(ctx) {
        let score = 30;
        if (ctx.density >= 2) score += 90; // Rất tốt để xem đám đông
        if (ctx.isStunned) score += 100;   // Xem hậu quả xe văng
        return score;
    }
}

// src/director/DirectorSystem.js
export class DirectorSystem {
    constructor(replayBuffer) {
        this.buffer = replayBuffer;
        this.active = false;
        
        // Quản lý Trạng thái nội bộ (Không dùng object động)
        this.currentShot = 'DRONE';
        this.shotTimer = 0;
        this.minShotDuration = 45; // ~1.5s
        
        this.context = { speed: 0, isStunned: false, isDrifting: false, density: 0, hasImpact: false };
    }

    update(targetCar, carsList, dt) {
        if (!this.active) return;
        this.shotTimer++;

        // Cập nhật Context (Tái sử dụng object this.context để ZERO-GC)
        this.context.speed = Math.hypot(targetCar.vx, targetCar.vy);
        this.context.isStunned = targetCar.state === CAR_STATES.STUNNED;
        this.context.isDrifting = targetCar.isDrifting;
        this.context.hasImpact = targetCar.justHit;
        
        this.context.density = 0;
        for (let i = 0; i < carsList.length; i++) {
            if (carsList[i].id !== targetCar.id) {
                let distSq = (targetCar.x - carsList[i].x)**2 + (targetCar.y - carsList[i].y)**2;
                if (distSq < 20000) this.context.density++;
            }
        }

        // Chấm điểm và đổi Shot nếu hết Cooldown
        if (this.shotTimer >= this.minShotDuration) {
            let scoreBumper = ShotScoring.evalBumper(this.context);
            let scoreSide = ShotScoring.evalSide(this.context);
            let scoreDrone = ShotScoring.evalDrone(this.context);

            // Quán tính góc máy (Shot Stickiness)
            if (this.currentShot === 'BUMPER') scoreBumper *= 1.3;
            if (this.currentShot === 'SIDE') scoreSide *= 1.3;
            if (this.currentShot === 'DRONE') scoreDrone *= 1.3;

            let bestScore = Math.max(scoreBumper, scoreSide, scoreDrone);
            let nextShot = bestScore === scoreBumper ? 'BUMPER' : (bestScore === scoreSide ? 'SIDE' : 'DRONE');

            if (nextShot !== this.currentShot) {
                this.currentShot = nextShot;
                this.shotTimer = 0;
                // Kích hoạt Transition (CUT hoặc EASE tùy vào Shot)
            }
        }
    }
}