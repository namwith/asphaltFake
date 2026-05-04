# Asphalt 2D Engine — Zero-GC Arcade Racing Architecture

A high-performance 2D arcade racing engine built with vanilla JavaScript, focused on:

- Deterministic simulation
- Zero-GC runtime architecture
- Rollback-ready systems
- Cinematic replay pipeline
- Dynamic AI camera director
- Arcade driving physics
- Combat racing mechanics
- Multiplayer-ready gameplay foundation

This project is designed as a **gameplay engineering portfolio project** inspired by:

- Mario Kart
- Blur
- Burnout
- Need for Speed
- F-Zero
- Drive to Survive cinematography

---

# ✨ Features

## 🚗 Arcade Racing Physics

- Drift physics
- Slipstream drafting
- Dynamic grip model
- Nitro system
- Spin-out stun recovery
- Weight-based handling

## 🧠 AI Racing System

- Lookahead spline driving
- Lane offset personalities
- Separation steering
- Dynamic overtaking
- Drift-aware steering
- Nitro usage logic

## 🎥 Cinematic Replay System

- Zero-GC replay buffer
- Slow-motion highlights
- Motion blur rendering
- Cinematic letterbox
- Dynamic action cameras

## 🎬 Director AI

Utility-scoring camera system inspired by sports broadcasting.

Supports:

- Bumper Cam
- Side Tracking Cam
- Drone Cam

Dynamic scoring based on:

- Speed
- Drift angle
- Impact events
- Nearby racers
- Stun states

## 🛡️ Combat Racing

- Shield system
- Perfect block timing
- Stun system
- Homing missiles
- Replay-triggered highlights

## ⚡ Performance Architecture

- Preallocated arrays
- Object reuse
- Zero runtime allocations
- Fixed timestep physics
- Replay ring buffer
- Deterministic-friendly systems

---

# 📁 Project Structure

```text
src/
│
├── ai/
│   ├── boids/
│   │   └── SeparationSystem.js
│   │
│   ├── control/
│   │   └── SteeringController.js
│   │
│   └── decision/
│       ├── AIBrain.js
│       └── Profiles.js
│
├── camera/
│   ├── Camera.js
│   ├── CameraModes.js
│   └── CinematicCamera.js
│
├── combat/
│   ├── ShieldSystem.js
│   └── StunSystem.js
│
├── config/
│   └── GameConfig.js
│
├── core/
│   ├── EventBus.js
│   └── GameLoop.js
│
├── director/
│   ├── DirectorSystem.js
│   ├── ShotMemory.js
│   └── ShotScoring.js
│
├── entities/
│   ├── Car.js
│   ├── PlayerCar.js
│   ├── AICar.js
│   ├── CarPhysics.js
│   ├── CarStates.js
│   └── EntityPool.js
│
├── gameplay/
│   ├── CheckpointSystem.js
│   ├── LapSystem.js
│   └── RankingSystem.js
│
├── items/
│   └── ItemManager.js
│
├── physics/
│   ├── CollisionSystem.js
│   └── SlipstreamSystem.js
│
├── rendering/
│   ├── MotionBlur.js
│   ├── ParticleSystem.js
│   ├── Renderer.js
│   │
│   └── UI/
│       ├── HUD.js
│       └── RankingUI.js
│
├── replay/
│   └── ReplayBuffer.js
│
├── track/
│   ├── Track.js
│   ├── TrackData.js
│   └── TrackSampler.js
│
└── main.js
```

---

# 🧱 Core Architecture

## Fixed Timestep Simulation

Physics runs at:

```js
16.666ms (60Hz)
```

Rendering is decoupled from simulation.

```text
Physics → ReplayBuffer → Director → Camera → Renderer
```

This guarantees:

- deterministic updates
- stable replay
- rollback readiness
- smooth rendering

---

# 🚀 Getting Started

## 1. Clone Repository

git clone [https://github.com/yourname/asphalt-2d-engine.git](https://github.com/yourname/asphalt-2d-engine.git)

cd asphalt-2d-engine

---

## 2. Install Vite

npm install

---

## 3. Start Development Server

npm run dev

---

## 4. Open Browser

[http://localhost:5173](http://localhost:5173)

---

# 🎮 Controls

| Key        | Action     |
| ---------- | ---------- |
| W / ↑      | Accelerate |
| S / ↓      | Brake      |
| A / ←      | Turn Left  |
| D / →      | Turn Right |
| Space      | Drift      |
| Left Shift | Nitro      |
| Left Ctrl  | Use Item   |

---

# 🧠 AI System

The AI uses:

- spline-based navigation
- steering decomposition
- local avoidance
- analog steering

## AI Profiles

```js
AGGRESSIVE;
CAUTIOUS;
PRO;
```

Each profile controls:

- reaction speed
- lane preference
- overtaking behavior
- blocking behavior

---

# 🎥 Replay System

## Replay Buffer

Replay snapshots are stored inside a circular buffer.

```js
ReplayBuffer.write(tick, cars);
```

Features:

- zero allocations
- frame history
- rollback-compatible
- deterministic storage

---

# 🎬 Director AI

The DirectorSystem evaluates camera shots in realtime.

## Utility Scoring

Each shot receives a score based on:

- speed
- impacts
- drift state
- nearby racers
- stun states

## Shot Types

### BUMPER

Low-angle speed shot.

Best for:

- high velocity
- missile flybys

---

### SIDE

Tracking cinematic shot.

Best for:

- drifting
- collisions
- overtakes

---

### DRONE

Broadcast-style overview.

Best for:

- pack racing
- crashes
- stun aftermath

---

# 🛡️ Shield System

## Normal Block

Blocks incoming projectile.

## Perfect Block

Activated within:

250\text{ ms}

Rewards:

- nitro gain
- replay trigger
- cinematic slow-motion

---

# ⚡ Zero-GC Philosophy

This engine avoids runtime allocations inside:

- physics
- AI
- rendering
- replay
- combat

## Techniques Used

### Preallocation

```js
new Array(MAX_PLAYERS);
```

### Object Mutation

```js
outInput.left = true;
```

instead of:

```js
return { left: true };
```

### Ring Buffers

```js
index = tick % HISTORY_SIZE;
```

---

# 🧩 Deterministic Design

Designed for rollback netcode compatibility.

## Deterministic Systems

- replay
- ranking
- stun
- item spawning
- AI steering

## Planned

- seeded RNG
- rollback reconciliation
- client prediction
- authoritative server

---

# 📈 Performance Goals

| System      | Target             |
| ----------- | ------------------ |
| Physics     | 60Hz               |
| Rendering   | 144 FPS            |
| Allocations | 0 during gameplay  |
| Replay      | 2s rolling history |
| Input Delay | Rollback-ready     |

---

# 🔥 Planned Features

## Multiplayer

- rollback netcode
- client prediction
- reconciliation
- lag compensation

## Combat

- missile entities
- mines
- EMP shockwaves
- item balancing

## Visuals

- screen-space motion blur
- tire smoke
- sparks
- camera shake
- chromatic aberration

## AI

- rubber banding
- adaptive aggression
- tactical blocking
- slipstream attacks

---

# 🛠️ Tech Stack

- Vanilla JavaScript
- HTML5 Canvas
- Vite
- Deterministic simulation architecture

No external game engine used.

---

# 🎯 Engineering Goals

This project focuses on demonstrating:

- gameplay engineering
- engine architecture
- performance optimization
- deterministic simulation
- AI systems
- rendering systems
- replay systems
- clean modular architecture

---

# 📸 Inspiration

Inspired by:

- Mario Kart
- Blur
- Burnout Paradise
- F-Zero GX
- Need for Speed
- Netflix: Drive to Survive

---

# 📄 License

MIT License

---

# 👨‍💻 Author

Built as a high-performance gameplay engineering portfolio project focused on:

- arcade racing systems
- deterministic simulation
- replay architecture
- cinematic camera systems
- multiplayer-ready gameplay foundations
