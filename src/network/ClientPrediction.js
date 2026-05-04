export class ClientPrediction {
    constructor(playerCar, inputBuffer, stateHistoryBuffer) {
        this.player = playerCar;
        this.inputs = inputBuffer;
        this.states = stateHistoryBuffer;
    }

    // Hàm này được gọi khi Client nhận được Snapshot từ Server
    reconcile(serverTick, serverState) {
        let historicalState = this.states.get(serverTick);
        if (!historicalState) return; // Snapshot quá cũ

        // Tính sai số
        let dx = serverState.x - historicalState.x;
        let dy = serverState.y - historicalState.y;
        let diffSq = dx*dx + dy*dy;

        // Nếu lệch quá 1px (Tolerance) -> Kích hoạt Rollback
        if (diffSq > 1.0) {
            // 1. Kéo xe về vị trí thực của Server
            this.player.x = serverState.x;
            this.player.y = serverState.y;
            this.player.vx = serverState.vx;
            this.player.vy = serverState.vy;
            this.player.angle = serverState.angle;

            // 2. Re-simulate (Mô phỏng lại) từ serverTick + 1 đến hiện tại
            // Lưu ý: Lấy currentTick từ GameLoop (chứa tick hiện tại của Client)
            let currentTick = window.Engine.currentTick; 
            
            for (let t = serverTick + 1; t <= currentTick; t++) {
                let pastInput = this.inputs.getInput(t);
                if (pastInput) {
                    // Cập nhật vật lý bằng Fixed Timestep (16.666ms)
                    this.player.updatePhysics(pastInput, 16.666);
                    
                    // Ghi đè lại lịch sử trạng thái mới
                    this.states.set(t, (state) => {
                        state.x = this.player.x;
                        state.y = this.player.y;
                        state.vx = this.player.vx;
                        state.vy = this.player.vy;
                        state.angle = this.player.angle;
                    });
                }
            }
        }
    }
}