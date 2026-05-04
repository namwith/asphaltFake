export class RankingUI {
  constructor(cars) {
    this.cars = cars;
  }

  draw(ctx, width, height) {
    ctx.save();
    ctx.textAlign = "right";
    ctx.font = "16px 'Courier New', monospace";

    // Vẽ danh sách xếp hạng
    for (let i = 0; i < this.cars.length; i++) {
      let car = this.cars[i];
      let yPos = 30 + (car.rank - 1) * 25; // Xếp vị trí hiển thị theo Rank

      ctx.fillStyle = car.id === 0 ? "#0cf" : "#fff"; // Đánh dấu màu Player

      // Tên giả lập
      let name =
        car.id === 0 ? "YOU" : car.isAI ? "BOT_" + car.id : "PLAYER_" + car.id;

      ctx.fillText(`${car.rank}. ${name}`, width - 20, yPos);
    }

    ctx.restore();
  }
}
