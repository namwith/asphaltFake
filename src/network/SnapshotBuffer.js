export class SnapshotBuffer {
    constructor(size = 10) {
        this.snapshots = []; // Mảng chứa các gói tin mạng
        this.maxSize = size;
    }

    push(snapshot) {
        this.snapshots.push(snapshot);
        // Sắp xếp lại để đề phòng gói tin đến không đúng thứ tự (UDP Out-of-order)
        this.snapshots.sort((a, b) => a.tick - b.tick); 
        
        if (this.snapshots.length > this.maxSize) {
            this.snapshots.shift();
        }
    }

    // Lấy 2 Snapshot bao bọc một thời điểm (renderTime) để nội suy Lerp
    getSurroundingSnapshots(renderTick) {
        let snap0 = null, snap1 = null;

        for (let i = 0; i < this.snapshots.length; i++) {
            if (this.snapshots[i].tick <= renderTick) {
                snap0 = this.snapshots[i];
            } else if (this.snapshots[i].tick > renderTick) {
                snap1 = this.snapshots[i];
                break;
            }
        }
        return { snap0, snap1 };
    }
}