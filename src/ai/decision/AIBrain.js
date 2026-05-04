import { Profiles } from "./Profiles.js";
import { SensorSystem } from "../perception/SensorSystem.js";
import { SteeringController } from "../control/SteeringController.js";

export class AIBrain {
  constructor(car, profileName = "BALANCED") {
    this.car = car;
    this.profile = Profiles[profileName] || Profiles.BALANCED;
    this.sensors = new SensorSystem();
    this.steering = new SteeringController();

    // Output input giả lập
    this.input = {
      up: false,
      down: false,
      left: false,
      right: false,
      nitro: false,
      drift: false,
    };

    // Biến cheatMultiplier để thực hiện Rubber-banding
    this.cheatMultiplier = 1.0;
  }

  update(track, trackSampler, allCars) {
    // 1. LẤY DỮ LIỆU TỪ PLAYER (Thường là cars[0])
    const player = allCars[0];

    // Tính toán Progress thực tế (Vòng đua + Phần trăm vòng hiện tại)
    const aiProgress = this.car.lap + this.car.progress;
    const playerProgress = player.lap + player.progress;
    const distance = aiProgress - playerProgress;

    // 2. LOGIC RUBBER-BANDING (SỰ LỪA DỐI NGỌT NGÀO)
    if (distance < -0.05) {
      // AI tụt hậu quá 5% đường đua -> "Nổi điên" rượt đuổi
      this.cheatMultiplier = 1.25;
      this.input.nitro = this.car.nitroAmount > 20; // Tự động xả Nitro
    } else if (distance > 0.03) {
      // AI vượt Player quá 3% -> "Nhân từ" chạy chậm lại chờ
      this.cheatMultiplier = 0.85;
      this.input.nitro = false;
    } else {
      this.cheatMultiplier = 1.0;
    }

    // 3. LOGIC LÁI XE CƠ BẢN (FOLLOW TRACK)
    const sensorData = this.sensors.scan(this.car, allCars);
    const targetPoint = trackSampler.getPointAhead(
      this.car,
      this.profile.lookAheadDist,
    );

    // Điều khiển vô lăng
    this.steering.calculate(this.car, targetPoint, this.input);

    // 4. NEÉ TRÁNH VA CHẠM (PERCEPTION)
    if (sensorData.front) {
      this.input.up = false;
      this.input.down = true; // Phanh nếu sắp tông
      if (sensorData.left) this.input.right = true;
      else this.input.left = true;
    } else {
      this.input.up = true;
      this.input.down = false;
    }

    // Trả về input đã được tính toán
    return this.input;
  }
}
