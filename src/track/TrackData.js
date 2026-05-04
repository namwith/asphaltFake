// File: src/track/TrackData.js

export const TRACK_DATA = {
  WIDTH: 160, // Mở rộng đường ra một xíu cho dễ Drift

  // Một bản đồ phức tạp (Grand Prix Circuit) thay vì vòng tròn
  DEFAULT_CIRCUIT: [
    { x: 0, y: 0 }, // Vạch xuất phát
    { x: 1000, y: 0 }, // Đoạn thẳng dài xả Nitro
    { x: 1800, y: 200 }, // Cua nhẹ
    { x: 2200, y: 800 },
    { x: 2000, y: 1500 }, // Cua tay áo (Hairpin 1) cực gắt
    { x: 1400, y: 1800 },
    { x: 600, y: 1400 }, // Đoạn chéo
    { x: 0, y: 800 }, // Bắt đầu cua chữ S (Chicanes)
    { x: -500, y: 1200 },
    { x: -1000, y: 800 },
    { x: -1200, y: 0 }, // Cua tay áo 2
    { x: -800, y: -600 },
    { x: -200, y: -200 }, // Đổ về đích
  ],

  ITEM_SPAWNS: [
    { x: 1400, y: 100 },
    { x: 1700, y: 1600 },
    { x: -250, y: 1000 },
    { x: -1000, y: -300 },
  ],
};
