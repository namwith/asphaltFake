export const GameConfig = {
  PHYSICS: {
    FIXED_DT: 16.666, // 60 Tick/s
    HISTORY_SIZE: 120, // Lưu 2 giây lịch sử cho Rollback/Replay
    MAX_PLAYERS: 8,
  },
  TRACK: {
    SAMPLES: 800,
    WIDTH: 150,
  },
  NETWORK: {
    CLIENT_PREDICTION: true,
    INTERPOLATION_DELAY: 100, // Nội suy xe đối thủ lùi lại 100ms
  },
};
