// src/core/GameLoop.js
import { Time } from "./Time.js";

export class GameLoop {
  constructor(physicsStep, renderStep, fixedDelta = 16.666) {
    this.physicsStep = physicsStep; // Hàm update logic/vật lý
    this.renderStep = renderStep; // Hàm vẽ
    this.fixedDelta = fixedDelta;

    this.time = new Time();
    this.accumulator = 0;
    this.isRunning = false;
  }

  start() {
    this.isRunning = true;
    this.time.reset();
    requestAnimationFrame((t) => this.loop(t));
  }

  loop(timestamp) {
    if (!this.isRunning) return;

    let frameTime = this.time.tick(timestamp);

    // Chống Spiral of Death (Giới hạn tối đa bù giờ)
    if (frameTime > 100) frameTime = 100;

    this.accumulator += frameTime;

    // Vòng lặp Vật lý Tất định (Deterministic)
    while (this.accumulator >= this.fixedDelta) {
      this.physicsStep(this.fixedDelta);
      this.accumulator -= this.fixedDelta;
    }

    // Truyền alpha (phần dư của accumulator) để Render nội suy mượt mà nếu cần
    const alpha = this.accumulator / this.fixedDelta;
    this.renderStep(alpha);

    requestAnimationFrame((t) => this.loop(t));
  }
}
