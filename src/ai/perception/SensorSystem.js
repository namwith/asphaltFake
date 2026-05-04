// File: src/ai/perception/SensorSystem.js
export class SensorSystem {
  scan(myCar, allCars) {
    let data = { front: false, left: false, right: false };
    let fX = Math.cos(myCar.angle);
    let fY = Math.sin(myCar.angle);
    // Vector vuông góc để check xe đối thủ lệch trái hay phải
    let rX = -fY,
      rY = fX;

    for (let i = 0; i < allCars.length; i++) {
      let other = allCars[i];
      if (other.id === myCar.id) continue;

      let dx = other.x - myCar.x;
      let dy = other.y - myCar.y;
      let distSq = dx * dx + dy * dy;

      // Bán kính quét Radar: ~150px
      if (distSq < 22500) {
        let forwardDist = dx * fX + dy * fY;
        let rightDist = dx * rX + dy * rY;

        // Nếu có xe chắn trước mặt (khoảng cách < 120px) và ở cùng làn (< 40px ngang)
        if (forwardDist > 0 && forwardDist < 120 && Math.abs(rightDist) < 40) {
          data.front = true;
          // Báo hiệu né trái hay né phải
          if (rightDist > 0) data.right = true;
          else data.left = true;
        }
      }
    }
    return data;
  }
}
