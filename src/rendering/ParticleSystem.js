// File: src/rendering/ParticleSystem.js
export class ParticleSystem {
  constructor(maxParticles = 1000) {
    this.maxParticles = maxParticles;
    this.particles = new Array(maxParticles);

    for (let i = 0; i < maxParticles; i++) {
      // Thêm type: 0 = Spark (Tia lửa), 1 = Smoke (Khói)
      this.particles[i] = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 0,
        color: "",
        size: 0,
        type: 0,
        active: false,
      };
    }
    this.lastUsedIndex = 0;
  }

  emit(x, y, vx, vy, life, color, size, type = 0) {
    for (let i = 0; i < this.maxParticles; i++) {
      let index = (this.lastUsedIndex + i) % this.maxParticles;
      let p = this.particles[index];
      if (!p.active) {
        p.x = x;
        p.y = y;
        p.vx = vx;
        p.vy = vy;
        p.life = life;
        p.maxLife = life;
        p.color = color;
        p.size = size;
        p.type = type;
        p.active = true;
        this.lastUsedIndex = index;
        return;
      }
    }
  }

  updateAndDraw(dt, ctx) {
    for (let i = 0; i < this.maxParticles; i++) {
      let p = this.particles[i];
      if (!p.active) continue;

      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.95; // Lực cản không khí
      p.vy *= 0.95;

      let lifeRatio = p.life / p.maxLife;
      ctx.globalAlpha = lifeRatio;
      ctx.fillStyle = p.color;

      if (p.type === 1) {
        // VẼ KHÓI: Nở to dần khi tan biến
        let currentSize = p.size * (2.0 - lifeRatio);
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // VẼ TIA LỬA: Kéo giãn theo chiều vận tốc (Motion blur vật lý)
        let speed = Math.hypot(p.vx, p.vy);
        if (speed > 0.5) {
          let angle = Math.atan2(p.vy, p.vx);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(angle);
          // Giãn dài ra dựa trên tốc độ, ốm lại
          ctx.fillRect(0, -p.size / 4, p.size + speed * 10, p.size / 2);
          ctx.restore();
        } else {
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }
    }
    ctx.globalAlpha = 1.0;
  }
}
