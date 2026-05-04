// File: src/camera/Camera.js
export class Camera {
  constructor(viewportWidth, viewportHeight) {
    this.x = 0;
    this.y = 0;
    this.zoom = 1.5; // Bắt đầu game sẽ zoom cận cảnh
    this.targetZoom = 1;
    this.shakeIntensity = 0;
    this.vW = viewportWidth;
    this.vH = viewportHeight;
  }

  follow(targetCar, dt) {
    // 1. Tính toán tốc độ thực tế của xe
    let speed = Math.hypot(targetCar.vx, targetCar.vy);

    // 2. LOOK-AHEAD (Nhìn về phía trước)
    // Xe chạy càng nhanh, Camera càng ném điểm nhìn về phía trước mũi xe
    let lookAheadFactor = 15;
    let targetX = targetCar.x + targetCar.vx * lookAheadFactor;
    let targetY = targetCar.y + targetCar.vy * lookAheadFactor;

    // Nội suy mượt (Lerp) vị trí Camera để không bị giật
    this.x += (targetX - this.x) * 0.08;
    this.y += (targetY - this.y) * 0.08;

    // 3. DYNAMIC ZOOM (Hiệu ứng tốc độ)
    // Chạy càng nhanh, Camera càng lùi ra xa để người chơi thấy đường
    // Giới hạn zoom từ 0.7 (rất xa) đến 1.2 (gần)
    this.targetZoom = Math.max(0.7, 1.2 - speed / 15);

    // Nội suy Zoom
    this.zoom += (this.targetZoom - this.zoom) * 0.05;

    // 4. Xử lý Rung lắc (Camera Shake) khi va chạm hoặc xả Nitro
    if (this.shakeIntensity > 0.1) {
      this.shakeIntensity *= Math.pow(0.8, dt / 16); // Giảm xóc dần
    } else {
      this.shakeIntensity = 0;
    }
  }

  addShake(intensity) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
  }

  apply(ctx) {
    // Tạo nhiễu ngẫu nhiên cho hiệu ứng rung
    let sX = (Math.random() - 0.5) * this.shakeIntensity;
    let sY = (Math.random() - 0.5) * this.shakeIntensity;

    // Áp dụng Ma trận Transform cho Canvas
    ctx.setTransform(
      this.zoom,
      0,
      0,
      this.zoom,
      this.vW / 2 - this.x * this.zoom + sX,
      this.vH / 2 - this.y * this.zoom + sY,
    );
  }
}
