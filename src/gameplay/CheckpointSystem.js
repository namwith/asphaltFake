export class CheckpointSystem {
  constructor(points = []) {
    this.points = points;
    this.totalCheckpoints = points.length;
  }

  update(cars) {
    if (this.totalCheckpoints === 0) return;

    for (let i = 0; i < cars.length; i++) {
      let car = cars[i];

      // đảm bảo init
      if (car.checkpointsPassed === undefined) {
        car.checkpointsPassed = 0;
      }

      let cp = this.points[car.checkpointsPassed];
      if (!cp) continue;

      let dx = car.x - cp.x;
      let dy = car.y - cp.y;

      if (dx * dx + dy * dy < cp.radius * cp.radius) {
        car.checkpointsPassed++;
      }
    }
  }
}
