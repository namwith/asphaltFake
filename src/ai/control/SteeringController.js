// File: src/ai/control/SteeringController.js
export class SteeringController {
  calculate(car, targetPoint, input) {
    let dx = targetPoint.x - car.x;
    let dy = targetPoint.y - car.y;
    let targetAngle = Math.atan2(dy, dx);

    // Tính toán góc chênh lệch (Angle Difference)
    let angleDiff = targetAngle - car.angle;

    // Chuẩn hóa góc về mốc -PI đến PI để xe luôn quay hướng gần nhất
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

    input.left = false;
    input.right = false;
    input.drift = false;

    // Vùng chết (Deadzone 0.08 radian) để xe không lắc lư trái/phải liên tục trên đoạn đường thẳng
    if (angleDiff > 0.08) input.right = true;
    else if (angleDiff < -0.08) input.left = true;

    // BÍ KÍP PRO: Tự động dùng phanh tay (Drift) nếu gặp góc cua gắt!
    if (Math.abs(angleDiff) > 0.7) {
      input.drift = true;
    }
  }
}
