export class Time {
  constructor() {
    this.lastTime = 0;
    this.deltaTime = 0;
    this.timeScale = 1.0;
  }

  reset() {
    this.lastTime = performance.now();
  }

  tick(currentTime) {
    let dt = currentTime - this.lastTime;
    this.lastTime = currentTime;

    // Tránh lỗi khi tab bị ẩn quá lâu (Max 100ms)
    if (dt > 100) dt = 100;

    this.deltaTime = dt * this.timeScale;
    return this.deltaTime;
  }
}
