export class BoostSystem {
  // Kích hoạt Boost (Ví dụ: Nấm tăng tốc)
  static applyBoost(car, duration) {
    car.boostTimer = duration;

    // Tích hợp Particle System qua EventBus
    window.EventBus.emit("BOOST_ACTIVATED", { carId: car.id });
  }

  // Nạp lại thanh Nitro khi ăn đồ
  static refillNitro(car, amount) {
    car.nitroAmount = Math.min(100, (car.nitroAmount || 0) + amount);
  }
}
