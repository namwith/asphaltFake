import { EntityPool } from '../../entities/EntityPool.js';

export class WeaponSystem {
    constructor(entityPool) {
        this.pool = entityPool;
    }

    fireMissile(shooterCar, targetCar) {
        // Offset để tên lửa bắn ra từ mũi xe, không phải giữa tâm xe
        let fX = Math.cos(shooterCar.angle);
        let fY = Math.sin(shooterCar.angle);
        let spawnX = shooterCar.x + fX * 30;
        let spawnY = shooterCar.y + fY * 30;

        // Gọi Pool sinh tên lửa (Zero-GC)
        this.pool.spawnMissile(spawnX, spawnY, shooterCar.vx, shooterCar.vy, targetCar);
        
        window.EventBus.emit('MISSILE_FIRED', { shooterId: shooterCar.id });
    }

    dropMine(car) {
        // Thả mìn ở đuôi xe
        let fX = Math.cos(car.angle);
        let fY = Math.sin(car.angle);
        let dropX = car.x - fX * 40;
        let dropY = car.y - fY * 40;

        this.pool.spawnMine(dropX, dropY); // Giả định EntityPool có hàm này
    }
}