export const CameraModes = {
  BUMPER: (target, out) => {
    let fX = Math.cos(target.angle);
    let fY = Math.sin(target.angle);

    out.x = target.x - fX * 70;
    out.y = target.y - fY * 70;
    out.zoom = 1.35;
  },

  SIDE: (target, out) => {
    let fX = Math.cos(target.angle);
    let fY = Math.sin(target.angle);
    let sX = -fY;
    let sY = fX;

    out.x = target.x - fX * 40 + sX * 110;
    out.y = target.y - fY * 40 + sY * 110;
    out.zoom = 1.2;
  },

  DRONE: (target, out) => {
    out.x = target.x;
    out.y = target.y;
    out.zoom = 0.75;
  },
};
