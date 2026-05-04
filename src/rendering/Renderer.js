// File: src/rendering/Renderer.js
export class Renderer {
  constructor(canvas, camera, track, particleSystem) {
    // Tắt alpha nền để tối ưu hiệu suất GPU
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.width = canvas.width;
    this.height = canvas.height;
    this.camera = camera;
    this.track = track;
    this.particles = particleSystem;

    // ==========================================
    // HỆ THỐNG VẾT LỐP (SKIDMARKS) - ZERO GC
    // ==========================================
    this.maxSkidmarks = 300;
    this.skidmarks = new Array(this.maxSkidmarks);
    for (let i = 0; i < this.maxSkidmarks; i++) {
      this.skidmarks[i] = { x: 0, y: 0, alpha: 0, angle: 0 };
    }
    this.skidIndex = 0;
  }

  _addSkidmark(car) {
    let sm = this.skidmarks[this.skidIndex];
    // Ghi đè tọa độ của xe vào vết lốp
    sm.x = car.x;
    sm.y = car.y;
    sm.angle = car.angle;
    sm.alpha = 0.6; // Bắt đầu với độ đậm 60%

    // Cuốn chiếu buffer
    this.skidIndex = (this.skidIndex + 1) % this.maxSkidmarks;
  }

  renderFrame(cars, alphaInterop) {
    // 1. Xóa màn hình nền
    this.ctx.fillStyle = "#1B5E20"; // Đổi màu nền thành Xanh cỏ cho giống bối cảnh đua ngoài trời
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.save();

    // 2. Áp dụng góc nhìn của Camera
    this.camera.apply(this.ctx);

    // 3. Vẽ Track (Đường nhựa)
    this.track.draw(this.ctx);

    // 4. CẬP NHẬT & VẼ VẾT LỐP (Vẽ dưới gầm xe)
    for (let i = 0; i < this.maxSkidmarks; i++) {
      let sm = this.skidmarks[i];
      if (sm.alpha > 0) {
        sm.alpha -= 0.003; // Mờ dần theo thời gian (~3 giây sẽ biến mất)

        this.ctx.save();
        this.ctx.translate(sm.x, sm.y);
        this.ctx.rotate(sm.angle);

        // Màu đen bán trong suốt
        this.ctx.fillStyle = `rgba(10, 10, 10, ${Math.max(0, sm.alpha)})`;

        // Vẽ 2 vệt lốp ở 2 bên bánh xe sau
        this.ctx.fillRect(-12, -20, 6, 12);
        this.ctx.fillRect(6, -20, 6, 12);

        this.ctx.restore();
      }
    }

    // 5. Vẽ Particle System (Khói, Tia lửa)
    this.particles.updateAndDraw(16.666, this.ctx);

    // 6. Vẽ các Xe (Cars) và kiểm tra Drift
    for (let i = 0; i < cars.length; i++) {
      cars[i].draw(this.ctx);

      // Nếu xe đang Drift và có tốc độ, in vết lốp ra đường
      let speed = Math.hypot(cars[i].vx, cars[i].vy);
      if (cars[i].isDrifting && speed > 2.0) {
        this._addSkidmark(cars[i]);

        // Bắn thêm một chút khói nhỏ dưới lốp (Gọi event sang main.js)
        if (Math.random() < 0.2) {
          window.EventBus.emit("SPAWN_SMOKE", {
            x: cars[i].x - Math.cos(cars[i].angle) * 20,
            y: cars[i].y - Math.sin(cars[i].angle) * 20,
          });
        }
      }
    }

    this.ctx.restore();
  }
}
