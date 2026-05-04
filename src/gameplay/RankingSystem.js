// File: src/gameplay/RankingSystem.js

export class RankingSystem {
  constructor(trackSampler, totalLaps) {
    this.trackSampler = trackSampler;
    this.totalLaps = totalLaps;
    this.rankedCars = []; // Zero-GC: Giữ nguyên một mảng riêng để sort
  }

  update(cars) {
    // Khởi tạo mảng xếp hạng một lần duy nhất nếu chưa có
    if (this.rankedCars.length !== cars.length) {
      this.rankedCars = [...cars];
    }

    // 1. Tính toán điểm số (Score) cho từng xe
    for (let i = 0; i < cars.length; i++) {
      let car = cars[i];

      // Cập nhật % quãng đường xe đang đi trên Track
      car.progress = this.trackSampler.getProgressFast(car);

      // THUẬT TOÁN XẾP HẠNG (SCORING)
      // Laps (10,000đ) > Checkpoints (100đ) > Progress (10đ)
      // Đảm bảo xe chạy vòng 2 luôn xếp trên xe vòng 1 dù % progress thấp hơn
      car._sortScore =
        car.lap * 10000 +
        (car.checkpointsPassed || 0) * 100 +
        car.progress * 10;
    }

    // 2. Sắp xếp mảng rankedCars giảm dần theo Điểm số
    // Dùng in-place sort trên mảng copy để không xáo trộn mảng cars gốc ở main.js
    this.rankedCars.sort((a, b) => b._sortScore - a._sortScore);

    // 3. Gán lại thứ hạng thực tế cho từng xe để UI hiển thị
    for (let i = 0; i < this.rankedCars.length; i++) {
      this.rankedCars[i].rank = i + 1;
    }
  }
}
