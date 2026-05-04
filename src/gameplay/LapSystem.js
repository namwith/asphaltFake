export class LapSystem {
    constructor(checkpointSystem, totalLaps) {
        this.checkpoints = checkpointSystem;
        this.totalLaps = totalLaps;
    }

    update(cars) {
        for (let i = 0; i < cars.length; i++) {
            let car = cars[i];
            
            // 1. Cập nhật Checkpoint
            this.checkpoints.update(car);

            // 2. Logic cộng Lap (Chỉ được cộng khi đã đi qua ĐỦ số checkpoint của 1 vòng)
            let isFinishLineCrossed = (car._prevProgress > 0.8 && car.progress < 0.2);
            
            if (isFinishLineCrossed) {
                if (car.checkpointsPassed >= this.checkpoints.total) {
                    car.lap++;
                    car.checkpointsPassed = 0; // Reset cho vòng tiếp theo
                    
                    if (!car.isAI) {
                        window.EventBus.emit('LAP_COMPLETED', { lap: car.lap, total: this.totalLaps });
                    }
                    
                    if (car.lap >= this.totalLaps) {
                        car.finished = true;
                        if (!car.isAI) window.EventBus.emit('RACE_FINISHED', { rank: car.rank });
                    }
                } else {
                    // Cảnh báo: Vượt rào / Đi tắt!
                    if (!car.isAI) window.EventBus.emit('WRONG_WAY_WARNING');
                }
            }
            
            // Chống đi lùi qua vạch đích
            if (car._prevProgress < 0.2 && car.progress > 0.8) {
                car.lap = Math.max(0, car.lap - 1);
            }
        }
    }
}