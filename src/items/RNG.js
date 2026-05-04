// src/items/RNG.js
// LCG (Linear Congruential Generator) - Đảm bảo mọi Client roll ra số giống hệt nhau
export class SeededRNG {
    constructor(seed) {
        this.seed = seed;
    }
    nextFloat() {
        this.seed = (this.seed * 9301 + 49297) % 233280;
        return this.seed / 233280;
    }
    // Lấy item dựa trên trọng số (Weighted Drop)
    rollItem(rank, itemTable) {
        let pool = itemTable[rank > 3 ? 'LOW_RANK' : 'HIGH_RANK'];
        let rand = this.nextFloat();
        let cumulative = 0;
        
        for (let i = 0; i < pool.length; i++) {
            cumulative += pool[i].weight;
            if (rand <= cumulative) return pool[i].type;
        }
        return pool[pool.length - 1].type;
    }
}

// src/items/ItemManager.js
export class ItemManager {
    constructor(maxItems, seed) {
        this.rng = new SeededRNG(seed);
        
        // ZERO-GC: Preallocate toàn bộ Item Box
        this.boxes = new Array(maxItems);
        for(let i = 0; i < maxItems; i++) {
            this.boxes[i] = { x: 0, y: 0, active: false, respawnTimer: 0 };
        }
    }

    // Hàm gọi 1 lần lúc nạp Map
    spawnBoxes(spawnPoints) {
        for(let i = 0; i < spawnPoints.length; i++) {
            this.boxes[i].x = spawnPoints[i].x;
            this.boxes[i].y = spawnPoints[i].y;
            this.boxes[i].active = true;
        }
    }

    update(dt, cars) {
        for (let i = 0; i < this.boxes.length; i++) {
            let box = this.boxes[i];
            
            // Xử lý Hồi sinh (Respawn)
            if (!box.active) {
                box.respawnTimer -= dt;
                if (box.respawnTimer <= 0) box.active = true;
                continue;
            }

            // Xử lý Va chạm (AABB cực nhẹ)
            for (let j = 0; j < cars.length; j++) {
                let car = cars[j];
                if (!car.hasItem && Math.abs(car.x - box.x) < 40 && Math.abs(car.y - box.y) < 40) {
                    box.active = false;
                    box.respawnTimer = 3000; // 3 giây hồi
                    car.hasItem = true;
                    car.itemType = this.rng.rollItem(car.rank, CONFIG.ITEM_TABLE);
                }
            }
        }
    }
}