import { ObjectPool } from "../utils/ObjectPool.js";
import { Missile } from "./Missile.js";

export class EntityPool {
  constructor() {
    // Cấp phát sẵn 20 quả tên lửa
    this.missiles = new ObjectPool(() => new Missile(), 20);
  }

  spawnMissile(x, y, vx, vy, target) {
    let m = this.missiles.acquire();
    if (m) m.fire(x, y, vx, vy, target);
  }

  updateAll(dt) {
    for (let i = 0; i < this.missiles.pool.length; i++) {
      if (this.missiles.pool[i]._active) {
        this.missiles.pool[i].update(dt);
      }
    }
  }
}
