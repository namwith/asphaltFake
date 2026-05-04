export class SlipstreamSystem {
  static update(cars, dt) {
    const maxDistance = 180;
    const dotThreshold = 0.96;

    for (let i = 0; i < cars.length; i++) {
      let chaser = cars[i];

      chaser.slipstreamIntensity *= 0.9;

      let best = 0;

      for (let j = 0; j < cars.length; j++) {
        if (i === j) continue;

        let leader = cars[j];

        let dx = leader.x - chaser.x;
        let dy = leader.y - chaser.y;

        let distSq = dx * dx + dy * dy;
        if (distSq > maxDistance * maxDistance) continue;

        let dist = Math.sqrt(distSq);

        let dirX = dx / dist;
        let dirY = dy / dist;

        let fwdX = Math.cos(chaser.angle);
        let fwdY = Math.sin(chaser.angle);

        let dot = dirX * fwdX + dirY * fwdY;

        if (dot > dotThreshold) {
          let intensity = (1 - dist / maxDistance) * (dot - dotThreshold);

          if (intensity > best) best = intensity;
        }
      }

      if (best > 0) {
        chaser.slipstreamIntensity += (best - chaser.slipstreamIntensity) * 0.1;
      }
    }
  }
}
