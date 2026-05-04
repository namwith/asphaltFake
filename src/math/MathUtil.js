export const MathUtil = {
    lerp: (a, b, t) => a + (b - a) * t,
    
    clamp: (val, min, max) => Math.max(min, Math.min(max, val)),
    
    // Đảm bảo góc luôn nằm trong khoảng -PI đến PI
    normalizeAngle: (angle) => {
        while (angle <= -Math.PI) angle += Math.PI * 2;
        while (angle > Math.PI) angle -= Math.PI * 2;
        return angle;
    },
    
    // Trả về khoảng cách bình phương (Tránh dùng Math.sqrt gây tốn CPU)
    distSq: (x1, y1, x2, y2) => {
        let dx = x2 - x1;
        let dy = y2 - y1;
        return dx * dx + dy * dy;
    }
};