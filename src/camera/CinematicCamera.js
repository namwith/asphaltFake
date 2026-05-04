export class CinematicCamera {
  constructor(vW, vH) {
    this.x = 0;
    this.y = 0;
    this.zoom = 1;

    this.vx = 0;
    this.vy = 0;

    this.vW = vW;
    this.vH = vH;

    this._target = { x: 0, y: 0, zoom: 1 };
  }

  update(mode, target, dt, isCut) {
    const dtSec = dt / 1000;

    CameraModes[mode](target, this._target);

    if (isCut) {
      this.x = this._target.x;
      this.y = this._target.y;
      this.zoom = this._target.zoom;
      this.vx = 0;
      this.vy = 0;
      return;
    }

    // =========================
    // SMOOTH DAMP CAMERA
    // =========================
    const stiffness = 10;
    const damping = 7;

    let ax = (this._target.x - this.x) * stiffness;
    let ay = (this._target.y - this.y) * stiffness;

    this.vx += ax * dtSec;
    this.vy += ay * dtSec;

    this.vx *= Math.exp(-damping * dtSec);
    this.vy *= Math.exp(-damping * dtSec);

    this.x += this.vx * dtSec;
    this.y += this.vy * dtSec;

    // Zoom smooth
    let zLerp = 1 - Math.exp(-8 * dtSec);
    this.zoom += (this._target.zoom - this.zoom) * zLerp;
  }

  apply(ctx) {
    ctx.setTransform(
      this.zoom,
      0,
      0,
      this.zoom,
      this.vW / 2 - this.x * this.zoom,
      this.vH / 2 - this.y * this.zoom,
    );
  }
}
