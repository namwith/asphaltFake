import { Car } from "./Car.js";
import { AIBrain } from "../ai/decision/AIBrain.js";

export class AICar extends Car {
  constructor(id, x, y, type, profileName) {
    super(id, x, y, type);
    this.brain = new AIBrain(this, profileName);
    this.isAI = true;
  }

  update(track, trackSampler, allCars, dt) {
    // 1. Hỏi bộ não xem nên bấm nút nào
    const aiInput = this.brain.update(track, trackSampler, allCars);

    // 2. ÁP DỤNG CHEAT MULTIPLIER VÀO VẬT LÝ
    // Chúng ta tạm thời nhân hệ số này vào dt để đánh lừa hệ thống gia tốc
    const modifiedDt = dt * this.brain.cheatMultiplier;

    // 3. Đưa input vào lõi Vật lý (CarPhysics)
    this.applyInputs(aiInput, modifiedDt);

    // 4. Tự động dùng Item nếu có (AI rất thông minh)
    if (this.hasItem && Math.random() < 0.01) {
      window.EventBus.emit("USE_ITEM", { carId: this.id });
    }
  }
}
