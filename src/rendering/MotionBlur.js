export class MotionBlur {
    constructor(intensity = 0.25) {
        this.intensity = intensity;
    }

    apply(ctx, width, height) {
        // Thay vì xóa toàn bộ Canvas (clearRect), ta tô một lớp màu đen bán trong suốt.
        // Khung hình trước sẽ mờ đi 25% thay vì biến mất, tạo thành vệt mờ chuyển động.
        ctx.fillStyle = `rgba(17, 17, 17, ${this.intensity})`;
        ctx.fillRect(0, 0, width, height);
    }
}