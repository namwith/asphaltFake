export class DirectorSystem {
  constructor(replayBuffer) {
    this.replayBuffer = replayBuffer;
    this.active = false;
    this.playbackTimer = 0;
    this.currentHighlight = null;
  }

  // Được gọi từ EventBus trong main.js khi có pha Takedown hoặc Perfect Block
  triggerHighlight(tick, carId) {
    console.log(
      `🎬 Director AI: Đang ghi hình pha Highlight của xe ${carId} tại khoảng thời gian ${tick}!`,
    );
    this.active = true;
    this.playbackTimer = 0;
    this.currentHighlight = { tick, targetId: carId };
  }

  update(cars, dt) {
    if (!this.active) return null;

    this.playbackTimer += dt;

    // Cảnh quay chậm (Cinematic) sẽ kéo dài 3 giây (3000ms)
    if (this.playbackTimer > 3000) {
      this.active = false;
      return null;
    }

    // Đạo diễn đang làm việc: Lùi lại một chút trong quá khứ để chiếu lại khoảnh khắc
    // (An toàn: Kiểm tra xem ReplayBuffer có tồn tại hàm getFrame không để tránh crash)
    if (this.replayBuffer && typeof this.replayBuffer.getFrame === "function") {
      let pastTick =
        this.currentHighlight.tick -
        60 +
        Math.floor(this.playbackTimer / 16.66);
      return this.replayBuffer.getFrame(pastTick);
    }

    return null;
  }
}
