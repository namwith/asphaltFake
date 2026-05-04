// File: src/entities/Missile.js
import { Interpolation } from "../math/Interpolation.js";
import { CollisionSystem } from "../physics/CollisionSystem.js";

export class Missile {
  constructor() {
    this._active = false;
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;
    this.angle = 0;
    this.target = null;
    this.lifeTime = 0;
    this.speed = 1.8; // Tốc độ tên lửa (Nhanh hơn xe một chút)
  }

  fire(x, y, vx, vy, target) {
    this.x = x;
    this.y = y;
    this.angle = Math.atan2(vy, vx);
    this.target = target;
    this.lifeTime = 5000; // Sống tối đa 5 giây
    this._active = true;
  }

  update(dt) {
    if (!this._active) return;
    this.lifeTime -= dt;

    if (this.lifeTime <= 0) {
      this._active = false; // Tự hủy nếu bay quá lâu
      return;
    }

    // Homing Logic: Lượn theo mục tiêu CÓ GIỚI HẠN
    if (this.target) {
      let dx = this.target.x - this.x;
      let dy = this.target.y - this.y;
      let desiredAngle = Math.atan2(dy, dx);

      // THUẬT TOÁN DODGE: Tên lửa chỉ bẻ lái được tối đa 0.05 radian/tick.
      // Nếu Player Drift đổi góc gắt hơn con số này, tên lửa sẽ bị trượt!
      this.angle = Interpolation.lerpAngle(this.angle, desiredAngle, 0.08);
    }

    // Cập nhật vị trí
    this.vx = Math.cos(this.angle) * this.speed;
    this.vy = Math.sin(this.angle) * this.speed;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // VFX: Xả khói đuôi liên tục (Bắn event cho ParticleSystem hứng)
    // Lưu ý: Cần đảm bảo EventBus.on('SPAWN_SMOKE') được đăng ký trong main.js
    if (Math.random() < 0.3) {
      window.EventBus.emit("SPAWN_SMOKE", {
        x: this.x - Math.cos(this.angle) * 15,
        y: this.y - Math.sin(this.angle) * 15,
      });
    }

    // Xử lý trúng đạn
    if (this.target && CollisionSystem.checkCircle(this, this.target, 30)) {
      window.EventBus.emit("MISSILE_HIT", {
        targetId: this.target.id,
        x: this.x,
        y: this.y,
      });

      // Kích hoạt nổ lớn
      for (let i = 0; i < 20; i++) {
        window.EventBus.emit("SPAWN_SPARK", { x: this.x, y: this.y });
      }
      this._active = false;
    }
  }
}
