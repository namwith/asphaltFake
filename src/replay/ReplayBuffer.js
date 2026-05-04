import { FrameSnapshot } from './FrameSnapshot.js';

export class ReplayBuffer {
    constructor(size) {
        this.size = size;
        this.frames = new Array(size);
        for (let i = 0; i < size; i++) {
            this.frames[i] = new FrameSnapshot();
        }
    }

    write(tick, carsList) {
        let frame = this.frames[tick % this.size];
        frame.tick = tick;

        for (let i = 0; i < carsList.length; i++) {
            let src = carsList[i];
            let dst = frame.cars[i];
            
            dst.x = src.x; dst.y = src.y;
            dst.vx = src.vx; dst.vy = src.vy;
            dst.angle = src.angle;
            dst.state = src.state;
            dst.slipstreamIntensity = src.slipstreamIntensity;
        }
    }

    get(tick) {
        let frame = this.frames[tick % this.size];
        return frame.tick === tick ? frame : null;
    }
}