// File: src/ai/decision/Profiles.js

export const Profiles = {
  BALANCED: {
    lookAheadDist: 80, // Tầm nhìn xa để căn cua (pixel) - Càng xa bẻ lái càng sớm
    aggression: 0.5, // Độ máu chiến (tỷ lệ xài vật phẩm, ép góc xe khác)
  },
  AGGRESSIVE: {
    lookAheadDist: 60, // Nhìn gần -> Phản xạ chậm hơn, lái gắt, hay lạng lách
    aggression: 0.9, // Cực kỳ máu chiến, hở ra là bắn tên lửa hoặc tông xe bạn
  },
  CAUTIOUS: {
    lookAheadDist: 120, // Nhìn xa -> Ôm cua rất mượt, phanh sớm, từ tốn
    aggression: 0.2, // Thích chạy an toàn, ít khi chủ động tấn công
  },
  PRO: {
    lookAheadDist: 100, // Tầm nhìn tối ưu nhất cho Racing Line
    aggression: 0.7, // Cân bằng hoàn hảo giữa việc đua tốc độ và chèn ép đối thủ
  },
};
