export class Track {
  constructor(controlPoints, width, samples = 800) {
    this.width = width;

    this.points = new Array(samples);
    this.normals = new Array(samples);
    this.lengths = new Array(samples);

    this.totalLength = 0;

    this._buildCatmullRom(controlPoints, samples);
  }

  _buildCatmullRom(cps, samples) {
    const n = cps.length;

    for (let i = 0; i < samples; i++) {
      let u = (i / samples) * n;
      let seg = Math.floor(u);
      let t = u - seg;

      let p0 = cps[(seg - 1 + n) % n];
      let p1 = cps[seg % n];
      let p2 = cps[(seg + 1) % n];
      let p3 = cps[(seg + 2) % n];

      let t2 = t * t;
      let t3 = t2 * t;

      let px =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);

      let py =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);

      this.points[i] = { x: px, y: py };

      if (i > 0) {
        let dx = px - this.points[i - 1].x;
        let dy = py - this.points[i - 1].y;

        let dist = Math.sqrt(dx * dx + dy * dy);

        this.totalLength += dist;
        this.lengths[i] = this.totalLength;

        this.normals[i] = { x: -dy / dist, y: dx / dist };
      } else {
        this.lengths[0] = 0;
        this.normals[0] = { x: 1, y: 0 };
      }
    }

    this.normals[0] = this.normals[samples - 1];
  }

  // 🔥 API chuẩn cho gameplay
  getPoint(index) {
    return this.points[index % this.points.length];
  }

  getNormal(index) {
    return this.normals[index % this.normals.length];
  }

  draw(ctx) {
    ctx.lineWidth = this.width;
    ctx.strokeStyle = "#333";
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(this.points[0].x, this.points[0].y);
    for (let i = 1; i < this.points.length; i++) {
      ctx.lineTo(this.points[i].x, this.points[i].y);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.strokeStyle = "#fff";
    ctx.setLineDash([30, 40]);

    ctx.beginPath();
    ctx.moveTo(this.points[0].x, this.points[0].y);
    for (let i = 1; i < this.points.length; i++) {
      ctx.lineTo(this.points[i].x, this.points[i].y);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.setLineDash([]);
  }
}
