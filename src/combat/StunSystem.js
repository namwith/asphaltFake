export class StunSystem {
    static applyStun(car, duration, sourceVelocity) {
        car.stunTimer = duration;
        
        // Tính lực xoáy (Quán tính) dựa trên tốc độ đâm
        let force = Math.hypot(sourceVelocity.x, sourceVelocity.y) * 0.05;
        // Xoay trái hay phải ngẫu nhiên dựa trên ID xe để giữ tính Deterministic
        let direction = (car.id % 2 === 0) ? 1 : -1; 
        
        car.spinVelocity = force * direction;
        car.hasItem = false; // Rớt đồ khi bị đâm
    }

    static updatePhysics(car, dt) {
        car.stunTimer -= dt;
        
        // Xe xoay tít
        car.angle += car.spinVelocity * dt;
        car.spinVelocity *= Math.pow(0.95, dt / 16); // Giảm dần tốc độ xoay

        // Lực cản siêu mạnh (Bị trượt xát trên mặt đường)
        car.vx *= 0.92;
        car.vy *= 0.92;

        car.x += car.vx * dt;
        car.y += car.vy * dt;

        // Phát tia lửa (Gọi sang EventBus để ParticleSystem hứng, không gọi trực tiếp)
        if (car.stunTimer > 0) {
            window.EventBus.emit('SPAWN_SPARK', { x: car.x, y: car.y });
        }
    }
}