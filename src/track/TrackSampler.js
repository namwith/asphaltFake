// File: src/track/TrackSampler.js
export class TrackSampler {
  constructor(track) {
    this.track = track;
  }

  getClosestIndex(car, searchRadius = 6) {
    let bestIndex = car._lastTrackIndex || 0;
    let bestDistSq = Infinity;
    let pts = this.track.points;
    let len = pts.length;

    for (let i = -searchRadius; i <= searchRadius; i++) {
      let idx = (car._lastTrackIndex + i + len) % len;
      let dx = car.x - pts[idx].x;
      let dy = car.y - pts[idx].y;
      let dSq = dx * dx + dy * dy;

      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestIndex = idx;
      }
    }
    car._lastTrackIndex = bestIndex;
    return bestIndex;
  }

  // 🚀 HÀM VỪA ĐƯỢC BỔ SUNG ĐỂ SỬA LỖI
  getPointAhead(car, lookAheadDist) {
    let currentIndex = this.getClosestIndex(car);
    let len = this.track.points.length;

    // Tính khoảng cách trung bình của mỗi điểm mốc trên đường để dịch index
    let avgSegmentLength = this.track.totalLength / len;
    let indexOffset = Math.floor(lookAheadDist / avgSegmentLength);

    let targetIndex = (currentIndex + indexOffset) % len;
    return this.track.points[targetIndex];
  }

  // 🚀 HÀM VỪA ĐƯỢC BỔ SUNG: Tính toán % quãng đường đã đi
    getProgressFast(car) {
        let idx = this.getClosestIndex(car);
        // Trả về một con số Float từ 0.0 đến 1.0 đại diện cho % vòng đua
        return idx / this.track.points.length;
    }

  constrain(car) {
    let idx = this.getClosestIndex(car);
    let p = this.track.points[idx];
    let n = this.track.normals[idx];

    let lateralDist = (car.x - p.x) * n.x + (car.y - p.y) * n.y;
    let halfWidth = this.track.width * 0.5;

    // Ép xe văng bật lại nếu đi quá lề đường
    if (Math.abs(lateralDist) > halfWidth) {
      let sign = Math.sign(lateralDist);
      car.x = p.x + n.x * halfWidth * sign;
      car.y = p.y + n.y * halfWidth * sign;
      car.vx *= 0.95;
      car.vy *= 0.95;
    }
  }
}
