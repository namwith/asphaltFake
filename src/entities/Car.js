import { CAR_STATS } from "../config/CarStats.js";
import { CarPhysics } from "../physics/CarPhysics.js"; // Nhớ import lõi Vật lý

export class Car {
  constructor(id, x, y, type = "BALANCED") {
    this.id = id;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.angle = 0;
    this.angularVelocity = 0;

    this.stats = CAR_STATS[type] || CAR_STATS.BALANCED;

    // Các trạng thái của xe
    this.isDrifting = false;
    this.slipstreamIntensity = 0;
    this.hasItem = false;
    this.itemType = null;

    // Combat & Item stats
    this.stunTimer = 0;
    this.spinVelocity = 0;
    this.boostTimer = 0;
    this.nitroAmount = 100;

    // Progress tracking
    this._lastTrackIndex = 0;
    this._prevProgress = 0;
    this.lap = 0;
    this.rank = 0;
    this.checkpointsPassed = 0;
    this.nextCheckpoint = 0;

    this.isAI = false;

    // Màu sắc xe: Player màu Xanh (id=0), AI tự động đổi màu theo ID
    this.color =
      this.id === 0 ? "#0cf" : `hsl(${(this.id * 60) % 360}, 80%, 60%)`;
  }

  // Kết nối với lõi Vật lý để di chuyển
  applyInputs(input, dt) {
    CarPhysics.update(this, input, dt);
  }

  // HÀM DRAW VỪA ĐƯỢC BỔ SUNG!
  draw(ctx) {
    ctx.save();

    // Di chuyển cọ vẽ đến tâm của xe và xoay theo hướng xe
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    // Vẽ vệt gió Hút (Slipstream)
    if (this.slipstreamIntensity > 0.5) {
      ctx.fillStyle = `rgba(255, 255, 255, ${this.slipstreamIntensity * 0.5})`;
      ctx.fillRect(10, -30, 2, 60);
      ctx.fillRect(15, -20, 2, 40);
    }

    // Vẽ Thân xe
    ctx.fillStyle = this.color;
    ctx.fillRect(-15, -25, 30, 50);

    // Vẽ Đèn pha
    ctx.fillStyle = "#fff";
    ctx.fillRect(5, -25, 10, 8);
    ctx.fillRect(-15, -25, 10, 8);

    // Hiệu ứng bị Choáng (Stun) xoay vòng
    if (this.stunTimer > 0) {
      ctx.strokeStyle = "#f1c40f";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 30 + Math.random() * 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }
}
