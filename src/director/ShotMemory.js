export class ShotMemory {
    constructor() {
        this.lastShot = null;
        this.consecutiveCount = 0;
    }

    record(shotType) {
        if (this.lastShot === shotType) {
            this.consecutiveCount++;
        } else {
            this.lastShot = shotType;
            this.consecutiveCount = 1;
        }
    }

    // Hàm phạt điểm những shot đã dùng quá nhiều lần
    getPenalty(shotType) {
        if (shotType === this.lastShot) {
            return this.consecutiveCount * -20; // Trừ điểm càng nặng nếu lặp càng nhiều
        }
        return 0;
    }
}