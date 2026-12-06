export interface SwitchChannel {
  id: string;
  keyLabel: string;
  trigger: string;
  destination: string;
  readout: string;
  dialAngle: number;
}

export const CHANNELS: SwitchChannel[] = [
  {
    id: 'booking',
    keyLabel: '01',
    trigger: 'Booking slot picked',
    destination: 'Calendar locked',
    readout: 'ROUTE 01 · BOOKING → CALENDAR LOCKED',
    dialAngle: -56,
  },
  {
    id: 'portal',
    keyLabel: '02',
    trigger: 'Portal report uploaded',
    destination: 'Record attached',
    readout: 'ROUTE 02 · PORTAL → RECORD ATTACHED',
    dialAngle: 0,
  },
  {
    id: 'cms',
    keyLabel: '03',
    trigger: 'CMS copy published',
    destination: 'Live site updated',
    readout: 'ROUTE 03 · CMS → SERVICE PAGE LIVE',
    dialAngle: 56,
  },
];

export const RIDER_STOPS = [-26, 2, 30] as const;
export const KEY_TRAVEL = -4.2;
