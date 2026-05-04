export class CollisionSystem {
  // Va chạm vòng tròn nhanh gọn
  static checkCircle(a, b, radiusSum) {
    let dx = a.x - b.x;
    let dy = a.y - b.y;
    return dx * dx + dy * dy < radiusSum * radiusSum;
  }

  // Đẩy 2 xe ra khỏi nhau khi va chạm (Zero-GC, Mutate trực tiếp)
  static resolveCarCollision(carA, carB) {
    let dx = carB.x - carA.x;
    let dy = carB.y - carA.y;
    let distSq = dx * dx + dy * dy;
    let minDistance = 40; // Bán kính va chạm của xe

    if (distSq > 0 && distSq < minDistance * minDistance) {
      let dist = Math.sqrt(distSq);
      let overlap = minDistance - dist;

      let nx = dx / dist;
      let ny = dy / dist;

      // Lực đẩy tách nhau ra
      carA.x -= nx * overlap * 0.5;
      carA.y -= ny * overlap * 0.5;
      carB.x += nx * overlap * 0.5;
      carB.y += ny * overlap * 0.5;

      // Chuyển giao động lượng (Momentum Transfer)
      let dvx = carA.vx - carB.vx;
      let dvy = carA.vy - carB.vy;
      carA.vx -= dvx * 0.1;
      carA.vy -= dvy * 0.1;
      carB.vx += dvx * 0.1;
      carB.vy += dvy * 0.1;
    }
  }
}
