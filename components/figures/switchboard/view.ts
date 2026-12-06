import { boxCorners, fitProjection, iso, lineOnTop, type Plane, type Plan, type Point3 } from '../../iso/iso-kit';
import { RIDER_STOPS } from './model';

export const WIDTH = 620;
export const HEIGHT = 390;

export const PLATE: Plan = { x: -124, y: -58, w: 258, d: 116, r: 8 };
export const PLATE_H = 12;
export const FOOT_H = 5;

export const CHANNEL_Y = RIDER_STOPS;

// Front-of-house key bank (left bay)
export const KEY_X = -102;
export const KEY_W = 28;
export const KEY_D = 18;
export const HOUSING_H = 4;
export const PLUNGER_REST_Z = 10;

// Counter dividing bridge (centre bay)
export const BRIDGE: Plan = { x: -16, y: -42, w: 32, d: 84, r: 3 };
export const BRIDGE_H = 15;
export const RIDER_CARRIAGE: Plan = { x: -7, y: -11, w: 14, d: 22, r: 2 };
export const RIDER_Z = BRIDGE_H;
export const RIDER_H = 5;

// Back-office receiver modules (right bay)
export const REC_X = 52;
export const REC_W = 30;
export const REC_D = 18;
export const REC_H = 12;

// Sync gauge dial stand (far back right)
export const DIAL_CENTER: Plane = [108, -36];
export const DIAL_R = 16;
export const DIAL_Z = 20;
export const DIAL_H = 8;
export const DIAL_TOP = DIAL_Z + DIAL_H;

export const P = fitProjection(
  [
    ...boxCorners(PLATE, -PLATE_H - FOOT_H, 0),
    [PLATE.x, PLATE.y, PLUNGER_REST_Z + 8],
    [DIAL_CENTER[0] + DIAL_R + 4, DIAL_CENTER[1] - DIAL_R, DIAL_TOP + 4],
  ],
  WIDTH,
  HEIGHT,
  { pad: 26, azimuth: 42, elevation: 30 },
);

export const at = (point: Point3) => iso(point, P);

export function needlePath(degrees: number) {
  const rad = (degrees * Math.PI) / 180;
  const [cx, cy] = DIAL_CENTER;
  const sx = Math.sin(rad);
  const sy = -Math.cos(rad);
  return lineOnTop([cx - sx * 2.8, cy - sy * 2.8], [cx + sx * (DIAL_R - 4.2), cy + sy * (DIAL_R - 4.2)], DIAL_TOP + 0.25, P);
}
