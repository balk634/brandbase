import {
  corners,
  cylinder,
  depthOf,
  insetPlan,
  joinPaths,
  knurl,
  lineOnTop,
  planOutline,
  radialTicks,
  ring,
  sideArc,
  sideSeam,
  slabOf,
  topMatrix,
  topTicks,
  type Flat,
  type Plan,
  type Plane,
  type SolidPaths,
} from '../../iso/iso-kit';
import {
  BRIDGE,
  BRIDGE_H,
  CHANNEL_Y,
  DIAL_CENTER,
  DIAL_H,
  DIAL_R,
  DIAL_TOP,
  DIAL_Z,
  FOOT_H,
  HOUSING_H,
  KEY_D,
  KEY_W,
  KEY_X,
  P,
  PLATE,
  PLATE_H,
  PLUNGER_REST_Z,
  REC_D,
  REC_H,
  REC_W,
  REC_X,
  RIDER_CARRIAGE,
  RIDER_H,
  RIDER_Z,
  at,
} from './view';

const byDepth = (points: Plane[]) =>
  [...points].sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P));

const FEET = byDepth(corners(PLATE, 20));
const BASE_SCREWS = corners(PLATE, 9);
const RULER_STRIP: Plan = { x: -108, y: PLATE.y + PLATE.d - 13, w: 140, d: 6, r: 1 };
const LABEL_PLATE: Plan = { x: 46, y: PLATE.y + PLATE.d - 15, w: 62, d: 10, r: 2 };
const TICKS = topTicks(RULER_STRIP.x + 4, RULER_STRIP.x + RULER_STRIP.w - 4, 4, 5, RULER_STRIP.y + 0.8, 0.6, [1.8, 3.2], P);

export const BASE_ART = {
  halo: slabOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P, 8).fill,
  feet: FEET.map(([x, y]) => [
    cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 24),
    cylinder(x, y, 5.2, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 24),
  ]),
  slab: slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6),
  seam: sideSeam(PLATE, -PLATE_H / 2, P, 8),
  groove: planOutline(insetPlan(PLATE, 4.5), 0, P, 8),
  screwRings: joinPaths(BASE_SCREWS.map(([x, y]) => ring(x, y, 2, 0, P, 16))),
  screws: BASE_SCREWS.map(([x, y]) => at([x, y, 0])),
  strip: slabOf(RULER_STRIP, 0, 0.6, P, 3),
  stripTicksMinor: TICKS.minor,
  stripTicksMajor: TICKS.major,
  stripScrews: [at([RULER_STRIP.x + 2, RULER_STRIP.y + 3, 0.6]), at([RULER_STRIP.x + RULER_STRIP.w - 2, RULER_STRIP.y + 3, 0.6])],
  labelPlate: slabOf(LABEL_PLATE, 0, 0.8, P, 3),
  labelInset: planOutline(insetPlan(LABEL_PLATE, 1.5), 0.8, P, 3),
  labelRules: joinPaths(
    [0, 1, 2].map((row) =>
      lineOnTop(
        [LABEL_PLATE.x + 7, LABEL_PLATE.y + 2.8 + row * 2.1],
        [LABEL_PLATE.x + (row === 1 ? 38 : 50), LABEL_PLATE.y + 2.8 + row * 2.1],
        0.8,
        P,
      ),
    ),
  ),
  labelScrews: [at([LABEL_PLATE.x + 3.5, LABEL_PLATE.y + 5, 0.8]), at([LABEL_PLATE.x + LABEL_PLATE.w - 3.5, LABEL_PLATE.y + 5, 0.8])],
};

export interface ChannelKeyArt {
  housing: SolidPaths;
  housingRing: string;
  stem: SolidPaths;
  cap: SolidPaths;
  capOutline: string;
  capDot: Flat;
  wireFrom: Flat;
  wireTo: Flat;
  collarLeft: SolidPaths;
  textTransform: string;
}

export const KEY_ARTS: ChannelKeyArt[] = CHANNEL_Y.map((cy) => {
  const basePlan: Plan = { x: KEY_X - 2, y: cy - KEY_D / 2 - 2, w: KEY_W + 4, d: KEY_D + 4, r: 3 };
  const capPlan: Plan = { x: KEY_X + 1, y: cy - KEY_D / 2 + 1, w: KEY_W - 2, d: KEY_D - 2, r: 3 };
  const cx = KEY_X + KEY_W / 2;
  return {
    housing: slabOf(basePlan, 0, HOUSING_H, P, 4, 0.5),
    housingRing: planOutline(insetPlan(basePlan, 2), HOUSING_H, P, 4),
    stem: cylinder(cx, cy, 4.2, HOUSING_H, PLUNGER_REST_Z - HOUSING_H, P, 24),
    cap: slabOf(capPlan, PLUNGER_REST_Z, 5.5, P, 5, 0.7),
    capOutline: planOutline(insetPlan(capPlan, 2.5), PLUNGER_REST_Z + 5.5, P, 4),
    capDot: at([cx + 7, cy - 4, PLUNGER_REST_Z + 5.5]),
    wireFrom: at([KEY_X + KEY_W + 2, cy, HOUSING_H / 2]),
    wireTo: at([BRIDGE.x - 1.5, cy, HOUSING_H / 2]),
    collarLeft: cylinder(BRIDGE.x - 1.5, cy, 2.4, 1, 2.4, P, 16),
    textTransform: topMatrix([KEY_X + 4.5, cy + 4.5], PLUNGER_REST_Z + 5.5, P, 'x'),
  };
});

const BRIDGE_TOP_SCREWS: Plane[] = [
  [BRIDGE.x + 5, BRIDGE.y + 5],
  [BRIDGE.x + BRIDGE.w - 5, BRIDGE.y + 5],
  [BRIDGE.x + 5, BRIDGE.y + BRIDGE.d - 5],
  [BRIDGE.x + BRIDGE.w - 5, BRIDGE.y + BRIDGE.d - 5],
];

export const BRIDGE_ART = {
  slab: slabOf(BRIDGE, 0, BRIDGE_H, P, 5, 1.0),
  seam: sideSeam(BRIDGE, BRIDGE_H * 0.5, P, 5),
  groove: planOutline(insetPlan(BRIDGE, 3), BRIDGE_H, P, 5),
  trackL: slabOf({ x: BRIDGE.x + 6, y: BRIDGE.y + 8, w: 3, d: BRIDGE.d - 16, r: 1 }, BRIDGE_H, 1.8, P, 3),
  trackR: slabOf({ x: BRIDGE.x + BRIDGE.w - 9, y: BRIDGE.y + 8, w: 3, d: BRIDGE.d - 16, r: 1 }, BRIDGE_H, 1.8, P, 3),
  screws: BRIDGE_TOP_SCREWS.map(([x, y]) => at([x, y, BRIDGE_H])),
  riderHalo: slabOf(insetPlan(RIDER_CARRIAGE, 1.5), RIDER_Z, 0.2, P, 3).fill,
  riderBody: slabOf(RIDER_CARRIAGE, RIDER_Z, RIDER_H, P, 4, 0.6),
  riderKnurl: cylinder(0, 0, 3.2, RIDER_Z + RIDER_H, 3, P, 24),
  riderKnurlLines: knurl(0, 0, 3.2, RIDER_Z + RIDER_H, RIDER_Z + RIDER_H + 3, 24, P),
  riderDot: at([0, 0, RIDER_Z + RIDER_H + 3]),
  riderZeroY: 0,
};

export interface ReceiverArt {
  wireFrom: Flat;
  wireTo: Flat;
  collarRight: SolidPaths;
  box: SolidPaths;
  seam: string;
  cap: SolidPaths;
  capRing: string;
  dots: Flat[];
}

export const RECEIVER_ARTS: ReceiverArt[] = CHANNEL_Y.map((cy) => {
  const boxPlan: Plan = { x: REC_X, y: cy - REC_D / 2, w: REC_W, d: REC_D, r: 3 };
  const capPlan = insetPlan(boxPlan, 3.2);
  return {
    wireFrom: at([BRIDGE.x + BRIDGE.w, cy, 2]),
    wireTo: at([REC_X, cy, 2]),
    collarRight: cylinder(BRIDGE.x + BRIDGE.w, cy, 2.2, 1, 2.4, P, 16),
    box: slabOf(boxPlan, 0, REC_H, P, 4, 0.7),
    seam: sideSeam(boxPlan, REC_H * 0.45, P, 4),
    cap: slabOf(capPlan, REC_H, 3.5, P, 4, 0.5),
    capRing: planOutline(insetPlan(capPlan, 2), REC_H + 3.5, P, 4),
    dots: [at([REC_X + REC_W - 4, cy - 4, REC_H]), at([REC_X + REC_W - 4, cy + 4, REC_H])],
  };
});

const [DCX, DCY] = DIAL_CENTER;
const DIAL_TICKS = radialTicks(DCX, DCY, DIAL_R - 2.6, 36, 6, DIAL_TOP, [1.4, 2.8], P, -Math.PI * 0.48, Math.PI * 0.96);

export const DIAL_ART = {
  pedestalBase: cylinder(DCX, DCY, 7.5, 0, 3, P, 28),
  post: cylinder(DCX, DCY, 4.2, 3, DIAL_Z - 3, P, 24),
  postBand: sideArc(DCX, DCY, 4.2, 11, P, 16),
  housing: cylinder(DCX, DCY, DIAL_R, DIAL_Z, DIAL_H, P, 48, 0.8),
  knurl: knurl(DCX, DCY, DIAL_R, DIAL_TOP - 3.2, DIAL_TOP, 56, P, 0.3),
  seam: sideArc(DCX, DCY, DIAL_R, DIAL_TOP - 3.2, P, 28),
  bezelRing: ring(DCX, DCY, DIAL_R - 2, DIAL_TOP, P, 48),
  ticksMinor: DIAL_TICKS.minor,
  ticksMajor: DIAL_TICKS.major,
  centerRing: ring(DCX, DCY, 2, DIAL_TOP, P, 18),
  centerDot: at([DCX, DCY, DIAL_TOP]),
  busFrom: at([BRIDGE.x + BRIDGE.w, -38, 2]),
  busVia: [at([DCX - 6, -46, 2])],
  busTo: at([DCX, DCY, 1.5]),
  labelTransform: topMatrix([DCX, DCY + 8], DIAL_TOP, P, 'x'),
  stopMarks: joinPaths(
    [-56, 0, 56].map((deg) => {
      const r = (deg * Math.PI) / 180;
      const sx = Math.sin(r) * (DIAL_R - 5.2);
      const sy = -Math.cos(r) * (DIAL_R - 5.2);
      return pathCircleRingDot([DCX + sx, DCY + sy], 0.9, DIAL_TOP);
    }),
  ),
};

function pathCircleRingDot(center: Plane, radius: number, z: number) {
  return ring(center[0], center[1], radius, z, P, 12);
}
