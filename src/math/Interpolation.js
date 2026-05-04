export const Interpolation = {
  lerp: (start, end, amt) => (1 - amt) * start + amt * end,

  // Nội suy góc quay an toàn, tìm đường ngắn nhất trên đường tròn
  lerpAngle: (a, b, t) => {
    let diff = b - a;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    return a + diff * t;
  },

  // Tạo độ mượt (Ease in - Ease out)
  smoothStep: (min, max, value) => {
    let x = Math.max(0, Math.min(1, (value - min) / (max - min)));
    return x * x * (3 - 2 * x);
  },
};
