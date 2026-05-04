import { GameConfig } from '../config/GameConfig.js';

export class FrameSnapshot {
    constructor() {
        this.tick = 0;
        this.cars = new Array(GameConfig.PHYSICS.MAX_PLAYERS);
        
        for (let i = 0; i < GameConfig.PHYSICS.MAX_PLAYERS; i++) {
            this.cars[i] = { 
                x: 0, y: 0, vx: 0, vy: 0, 
                angle: 0, state: 0, slipstreamIntensity: 0 
            };
        }
    }
}