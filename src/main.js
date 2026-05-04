// ============================================================================
// 1. IMPORTS TẤT CẢ CÁC MODULE LÕI
// ============================================================================
import { GameLoop } from "./core/GameLoop.js";
import { EventBus } from "./core/EventBus.js";
import { GameConfig } from "./config/GameConfig.js";

import { Track } from "./track/Track.js";
import { TRACK_DATA } from "./track/TrackData.js";
import { TrackSampler } from "./track/TrackSampler.js";

import { PlayerCar } from "./entities/PlayerCar.js";
import { AICar } from "./entities/AICar.js";
import { EntityPool } from "./entities/EntityPool.js";

import { SlipstreamSystem } from "./physics/SlipstreamSystem.js";
import { CollisionSystem } from "./physics/CollisionSystem.js";

import { ItemManager } from "./items/ItemManager.js";
import { ShieldSystem } from "./combat/ShieldSystem.js";
import { RankingSystem } from "./gameplay/RankingSystem.js";
import { CheckpointSystem } from "./gameplay/CheckpointSystem.js";
import { LapSystem } from "./gameplay/LapSystem.js";

import { ReplayBuffer } from "./replay/ReplayBuffer.js";
import { DirectorSystem } from "./director/DirectorSystem.js";

import { Camera } from "./camera/Camera.js";
import { CinematicCamera } from "./camera/CinematicCamera.js";
import { MotionBlur } from "./rendering/MotionBlur.js";
import { ParticleSystem } from "./rendering/ParticleSystem.js";
import { Renderer } from "./rendering/Renderer.js";
import { HUD } from "./rendering/UI/HUD.js";
import { RankingUI } from "./rendering/UI/RankingUI.js";

class InputSystem {
  constructor() {
    this.keys = {
      up: false,
      down: false,
      left: false,
      right: false,
      drift: false,
      nitro: false,
      item: false,
    };

    // keydown = Nhấn phím xuống (Bật)
    window.addEventListener("keydown", (e) => this.handle(e, true));
    // keyup = Nhả phím ra (Ngắt)
    window.addEventListener("keyup", (e) => this.handle(e, false));
  }

  handle(e, state) {
    // 1. Chạy bằng W, A, S, D (Hỗ trợ cả viết hoa lẫn viết thường khi lỡ bật CapsLock)
    if (e.key === "w" || e.key === "W") this.keys.up = state; // Ga
    if (e.key === "s" || e.key === "S") this.keys.down = state; // Phanh / Lùi
    if (e.key === "a" || e.key === "A") this.keys.left = state; // Trái
    if (e.key === "d" || e.key === "D") this.keys.right = state; // Phải

    // 2. Drift bằng mũi tên xuống
    if (e.key === "ArrowDown") this.keys.drift = state;

    // 3. Nitro bằng Space
    if (e.code === "Space") this.keys.nitro = state;

    // 4. Bắn Vật phẩm (Giữ phím J hoặc Shift để bắn, bạn có thể tự đổi sau)
    if (e.key === "j" || e.key === "J" || e.code === "ShiftLeft")
      this.keys.item = state;
  }

  get() {
    return this.keys;
  }
}

// ============================================================================
// 2. GLOBAL SETUP
// ============================================================================
window.EventBus = new EventBus();
window.Engine = { currentTick: 0 };

window.onload = () => {
  console.log("🚀 KHỞI ĐỘNG ASPHALT 2D ENGINE (ZERO-GC PRODUCTION BUILD) 🚀");

  const canvas = document.getElementById("gameCanvas");
  const input = new InputSystem();

  const track = new Track(TRACK_DATA.DEFAULT_CIRCUIT, TRACK_DATA.WIDTH);
  const trackSampler = new TrackSampler(track);

  // ĐÃ FIX: Tự động lấy các điểm trên đường đua làm Checkpoint với bán kính 300px
  const checkpointData = TRACK_DATA.DEFAULT_CIRCUIT.map((pt) => ({
    x: pt.x,
    y: pt.y,
    radius: 300,
  }));
  const checkpoints = new CheckpointSystem(checkpointData);
  const lapSystem = new LapSystem(checkpoints, 3);
  const rankingSystem = new RankingSystem(trackSampler, 3);

  const entityPool = new EntityPool();
  const itemManager = new ItemManager(10, 12345);

  const cars = [
    new PlayerCar(0, track.points[0].x, track.points[0].y, "SPEEDSTER"),
    new AICar(
      1,
      track.points[10].x,
      track.points[10].y,
      "BALANCED",
      "AGGRESSIVE",
    ),
    new AICar(2, track.points[20].x, track.points[20].y, "TANK", "CAUTIOUS"),
    new AICar(3, track.points[30].x, track.points[30].y, "BALANCED", "PRO"),
    new AICar(4, track.points[40].x, track.points[40].y, "TANK", "AGGRESSIVE"),
    new AICar(5, track.points[50].x, track.points[50].y, "SPEEDSTER", "PRO"),
  ];
  const player = cars[0];
  const playerShield = new ShieldSystem(player);

  const replayBuffer = new ReplayBuffer(GameConfig.PHYSICS.HISTORY_SIZE);
  const director = new DirectorSystem(replayBuffer);

  window.EventBus.on("PERFECT_BLOCK", (data) =>
    director.triggerHighlight(window.Engine.currentTick, data.carId),
  );
  window.EventBus.on("TAKEDOWN", (data) =>
    director.triggerHighlight(window.Engine.currentTick, data.attackerId),
  );

  const camera = new Camera(canvas.width, canvas.height);
  const cineCamera = new CinematicCamera(canvas.width, canvas.height);
  const particles = new ParticleSystem(1000);
  const motionBlur = new MotionBlur(0.3);
  const renderer = new Renderer(canvas, camera, track, particles);
  const hud = new HUD(player, 3);
  const rankingUI = new RankingUI(cars);

  function physicsStep(dt) {
    const inputState = input.get();

    itemManager.update(dt, cars);
    playerShield.update(dt);

    entityPool.updateAll(dt);

    // ✅ FIX
    SlipstreamSystem.update(cars);

    for (let i = 0; i < cars.length; i++) {
      let car = cars[i];

      if (car.isAI) {
        car.update(track, trackSampler, cars, dt);
      } else {
        car.update(input, dt);
      }

      trackSampler.constrain(car);
    }

    rankingSystem.update(cars);
    lapSystem.update(cars);
  }

  function renderStep(alpha) {
    const ctx = canvas.getContext("2d", { alpha: false });

    if (director.active) {
      let frame = director.update(cars, 16.66);
      if (!frame) return;

      motionBlur.apply(ctx, canvas.width, canvas.height);

      ctx.save();
      cineCamera.apply(ctx);
      track.draw(ctx);

      for (let i = 0; i < frame.cars.length; i++) {
        cars[i].x = frame.cars[i].x;
        cars[i].y = frame.cars[i].y;
        cars[i].angle = frame.cars[i].angle;
        cars[i].draw(ctx);
      }
      ctx.restore();

      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, 60);
      ctx.fillRect(0, canvas.height - 60, canvas.width, 60);

      ctx.fillStyle = "red";
      ctx.font = "20px Arial";
      ctx.fillText("⏺ REPLAY HIGHLIGHT", 20, 40);
    } else {
      renderer.renderFrame(cars, alpha);
      hud.draw(ctx, canvas.width, canvas.height);
      rankingUI.draw(ctx, canvas.width, canvas.height);
    }
  }

  const engine = new GameLoop(
    physicsStep,
    renderStep,
    GameConfig.PHYSICS.FIXED_DT,
  );
  engine.start();
};
