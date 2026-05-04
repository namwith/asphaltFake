export class SeparationSystem {
  static applyRepulsion(aiCar, allCars) {
    let forceX = 0;
    let forceY = 0;

    const radius = 80;
    const radiusSq = radius * radius;

    for (let i = 0; i < allCars.length; i++) {
      let other = allCars[i];
      if (other.id === aiCar.id) continue;

      let dx = aiCar.x - other.x;
      let dy = aiCar.y - other.y;
      let distSq = dx * dx + dy * dy;

      if (distSq > 0 && distSq < radiusSq) {
        let dist = Math.sqrt(distSq);

        // falloff mượt (linear instead of 1/dist²)
        let strength = (radius - dist) / radius;

        forceX += (dx / dist) * strength;
        forceY += (dy / dist) * strength;
      }
    }

    // Smooth apply (anti jitter)
    aiCar.vx += forceX * 0.4;
    aiCar.vy += forceY * 0.4;
  }
}
