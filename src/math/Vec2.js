export class Vec2 {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    set(x, y) {
        this.x = x; this.y = y;
        return this;
    }

    copy(v) {
        this.x = v.x; this.y = v.y;
        return this;
    }

    // Ghi đè trực tiếp để không sinh rác
    add(v) {
        this.x += v.x; this.y += v.y;
        return this;
    }

    sub(v) {
        this.x -= v.x; this.y -= v.y;
        return this;
    }

    mult(scalar) {
        this.x *= scalar; this.y *= scalar;
        return this;
    }

    magSq() {
        return this.x * this.x + this.y * this.y;
    }

    mag() {
        return Math.sqrt(this.magSq());
    }

    normalize() {
        let m = this.mag();
        if (m > 0) {
            this.x /= m;
            this.y /= m;
        }
        return this;
    }

    static dot(v1, v2) {
        return v1.x * v2.x + v1.y * v2.y;
    }
}