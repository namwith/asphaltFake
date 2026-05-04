export class HUD {
  constructor(playerCar, totalLaps) {
    this.player = playerCar;
    this.totalLaps = totalLaps;
    this.messages = []; // Lưu các thông báo chớp nhoáng (Flash messages)

    // Lắng nghe sự kiện để đẩy thông báo lên màn hình
    window.EventBus.on("PERFECT_BLOCK", () =>
      this.addMessage("PERFECT BLOCK!", "#f1c40f"),
    );
    window.EventBus.on("OVERTAKE", (data) => {
      if (data.carId === this.player.id)
        this.addMessage("Gained Rank: " + data.newRank, "#2ecc71");
    });
    window.EventBus.on("WRONG_WAY_WARNING", () =>
      this.addMessage("WRONG WAY!", "#e74c3c"),
    );
  }

  addMessage(text, color) {
    this.messages.push({ text, color, timer: 120 }); // Hiển thị trong ~2 giây (60 ticks/s)
  }

  draw(ctx, width, height) {
    ctx.save();
    ctx.font = "20px 'Courier New', monospace";
    ctx.textAlign = "left";

    // 1. Tốc độ (Speedometer)
    let speed = Math.hypot(this.player.vx, this.player.vy) * 50; // Giả lập km/h
    ctx.fillStyle = speed > 150 ? "#e74c3c" : "#fff";
    ctx.fillText(`SPEED: ${Math.floor(speed)} km/h`, 20, height - 30);

    // 2. Vòng đua (Lap Counter)
    ctx.fillStyle = "#fff";
    ctx.fillText(
      `LAP: ${Math.floor(this.player.lap) + 1} / ${this.totalLaps}`,
      20,
      40,
    );

    // 3. Vị trí (Rank)
    ctx.font = "bold 30px 'Courier New', monospace";
    ctx.fillText(`POS: ${this.player.rank || 1}`, 20, 80);

    // 4. Thanh Nitro
    let nitroWidth = (this.player.nitroAmount || 0) * 2; // Nitro max 100
    ctx.fillStyle = "#333";
    ctx.fillRect(20, height - 60, 200, 10);
    ctx.fillStyle = this.player.nitroAmount >= 100 ? "#0cf" : "#3498db";
    ctx.fillRect(20, height - 60, nitroWidth, 10);

    // 5. Vẽ Flash Messages (Giữa màn hình)
    ctx.textAlign = "center";
    ctx.font = "bold 36px 'Courier New', monospace";
    for (let i = this.messages.length - 1; i >= 0; i--) {
      let msg = this.messages[i];
      ctx.fillStyle = msg.color;
      ctx.globalAlpha = msg.timer / 120; // Fade out mượt
      ctx.fillText(msg.text, width / 2, 100 + i * 40);

      msg.timer -= 1;
      if (msg.timer <= 0) this.messages.splice(i, 1);
    }

    ctx.restore();
  }
}
