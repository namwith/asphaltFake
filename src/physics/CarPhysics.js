// File: src/physics/CarPhysics.js
export class CarPhysics {
  static update(car, input, dt) {
    if (car.stunTimer > 0) {
      car.stunTimer -= dt;
      car.angle += car.spinVelocity * dt;
      car.vx *= Math.pow(0.95, dt / 16);
      car.vy *= Math.pow(0.95, dt / 16);
      car.x += car.vx * dt;
      car.y += car.vy * dt;
      return;
    }

    // 1. CHUẨN BỊ VECTOR KHÔNG GIAN CỤC BỘ (LOCAL SPACE)
    let fX = Math.cos(car.angle);
    let fY = Math.sin(car.angle);
    // Vector vuông góc (Right vector) dùng để tính lực trượt ngang
    let rX = -fY;
    let rY = fX;

    // Vận tốc hiện tại tách thành 2 hướng: Tới (Forward) và Ngang (Lateral)
    let forwardSpeed = car.vx * fX + car.vy * fY;
    let lateralSpeed = car.vx * rX + car.vy * rY;

    let absSpeed = Math.abs(forwardSpeed);
    car.isDrifting = input.drift && absSpeed > 0.2;

    // 2. HỆ THỐNG LÁI (STEERING)
    if (absSpeed > 0.05) {
      // Đi càng nhanh, góc đánh lái càng hẹp (tránh lật xe)
      let speedFactor = 1.0 - Math.min(absSpeed / 10.0, 0.7);
      let turnRate = car.stats.turn * speedFactor;

      // Đang drift thì bẻ cua gắt hơn
      if (car.isDrifting) turnRate *= 1.8;

      let desiredTurn = 0;
      if (input.left) desiredTurn = -turnRate;
      if (input.right) desiredTurn = turnRate;

      car.angularVelocity += (desiredTurn - car.angularVelocity) * 0.2;
    } else {
      car.angularVelocity *= 0.8; // Đứng im thì trả lái nhanh
    }
    car.angle += car.angularVelocity * dt;

    // Cập nhật lại Vector Hướng sau khi xe đã xoay vô lăng
    fX = Math.cos(car.angle);
    fY = Math.sin(car.angle);
    rX = -fY;
    rY = fX;

    // 3. GIA TỐC VÀ PHANH (Chỉ tác động lên trục Tới)
    let boost =
      car.boostTimer > 0 || (input.nitro && car.nitroAmount > 0)
        ? car.stats.nitroBoost
        : 1.0;
    if (input.nitro && car.nitroAmount > 0 && car.boostTimer <= 0)
      car.nitroAmount -= 0.1 * dt;
    if (car.boostTimer > 0) car.boostTimer -= dt;

    let slipstreamBuff = 1.0 + car.slipstreamIntensity * 0.3;

    if (input.up) forwardSpeed += car.stats.accel * boost * slipstreamBuff * dt;
    if (input.down) forwardSpeed -= car.stats.brake * dt;

    // 4. LỰC BÁM ĐƯỜNG MỚI (MA SÁT LỐP XE - CHÌA KHÓA CHỮA BỆNH CHẠY NGANG)
    // Lực cản gió (Drag) giảm tốc độ đi thẳng
    forwardSpeed *= Math.pow(car.stats.drag, dt / 16);

    // MA SÁT NGANG: Ép xe không trượt ngang.
    // Grip càng cao (0.95 -> 0.8), xe càng bám đường tốt.
    // Khi Drift, ta hạ Grip xuống để xe lướt (slide) một cách có kiểm soát.
    let targetGrip = car.isDrifting ? car.stats.driftGrip : car.stats.grip;
    // Nếu không đi ga (thả trôi), độ bám cũng giảm
    if (!input.up && !input.down) targetGrip *= 1.01;

    // Cắt đứt hoàn toàn vận tốc ngang dựa vào độ bám lốp
    lateralSpeed *= Math.pow(targetGrip, dt / 16);

    // 5. TỔNG HỢP LẠI VÀ DI CHUYỂN
    car.vx = fX * forwardSpeed + rX * lateralSpeed;
    car.vy = fY * forwardSpeed + rY * lateralSpeed;

    car.x += car.vx * dt;
    car.y += car.vy * dt;
  }
}
