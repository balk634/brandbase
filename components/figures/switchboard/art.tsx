import * as React from 'react';
import { Dots, FaceText, Line, Solid, Wire } from '../../iso/react/draw';
import { CHANNELS } from './model';
import { BASE_ART, BRIDGE_ART, DIAL_ART, KEY_ARTS, RECEIVER_ARTS } from './geometry';
import { needlePath } from './view';
import { SwitchboardLive } from './live';

const BASE = (
  <g key="base">
    <path className="iso-halo" d={BASE_ART.halo} />
    {BASE_ART.feet.map((parts, index) => (
      <g key={index}>
        {parts.map((paths, part) => (
          <Solid key={part} paths={paths} tone={part ? 'mid' : 'lo'} crease="faint" />
        ))}
      </g>
    ))}
    <Solid
      paths={BASE_ART.slab}
      tone="mid"
      crease="faint"
      inner={<Line d={BASE_ART.seam} tone="faint" />}
    />
    <Line d={BASE_ART.groove} tone="lo" />
    <Line d={BASE_ART.screwRings} tone="lo" />
    <Dots points={BASE_ART.screws} size={0.5} tone="mid" />
    <Solid paths={BASE_ART.strip} tone="lo" crease="none" />
    <Line d={BASE_ART.stripTicksMinor} tone="lo" />
    <Line d={BASE_ART.stripTicksMajor} tone="mid" />
    <Dots points={BASE_ART.stripScrews} size={0.45} tone="mid" />
    <Solid paths={BASE_ART.labelPlate} tone="lo" crease="none" />
    <Line d={BASE_ART.labelInset} tone="faint" />
    <Line d={BASE_ART.labelRules} tone="lo" free />
    <Dots points={BASE_ART.labelScrews} size={0.45} tone="mid" />
  </g>
);

const KEY_HOUSINGS = KEY_ARTS.map((k, i) => (
  <g key={`kh-${i}`}>
    <Wire from={k.wireFrom} to={k.wireTo} tone="mid" ends="both" size={1.15} />
    <Solid paths={k.collarLeft} tone="lo" crease="faint" />
    <Solid paths={k.housing} tone="mid" crease="faint" />
    <Line d={k.housingRing} tone="faint" />
    <Solid paths={k.stem} tone="lo" crease="none" />
  </g>
));

const KEY_PLUNGERS = KEY_ARTS.map((k, i) => (
  <g key={`kp-${i}`}>
    <Solid paths={k.cap} tone="hi" crease="faint">
      <Line d={k.capOutline} tone="faint" />
      <Dots points={[k.capDot]} size={0.65} tone="hi" />
      <FaceText transform={k.textTransform} size={3.1} tone="hi">
        {CHANNELS[i].keyLabel}
      </FaceText>
    </Solid>
  </g>
));

const BRIDGE_BASE = (
  <g key="bridge-base">
    <Solid
      paths={BRIDGE_ART.slab}
      tone="hi"
      crease="faint"
      inner={<Line d={BRIDGE_ART.seam} tone="faint" />}
    />
    <Line d={BRIDGE_ART.groove} tone="lo" />
    <Dots points={BRIDGE_ART.screws} size={0.5} tone="mid" />
    <Solid paths={BRIDGE_ART.trackL} tone="lo" crease="faint" />
    <Solid paths={BRIDGE_ART.trackR} tone="lo" crease="faint" />
  </g>
);

const BRIDGE_RIDER = (
  <g key="bridge-rider">
    <path className="iso-halo" d={BRIDGE_ART.riderHalo} />
    <Solid paths={BRIDGE_ART.riderBody} tone="hi" lit crease="faint" />
    <Solid paths={BRIDGE_ART.riderKnurl} tone="mid" crease="faint" />
    <Line d={BRIDGE_ART.riderKnurlLines} tone="lo" />
    <Dots points={[BRIDGE_ART.riderDot]} size={0.6} tone="hi" />
  </g>
);

const RECEIVER_WIRES = RECEIVER_ARTS.map((r, i) => (
  <g key={`rw-${i}`}>
    <Solid paths={r.collarRight} tone="lo" crease="faint" />
    <Wire from={r.wireFrom} to={r.wireTo} tone="mid" ends="both" size={1.15} flow />
  </g>
));

const RECEIVER_MODULES = RECEIVER_ARTS.map((r, i) => (
  <g key={`rm-${i}`}>
    <Solid
      paths={r.box}
      tone="mid"
      crease="faint"
      inner={<Line d={r.seam} tone="faint" />}
    />
    <Solid paths={r.cap} tone="hi" crease="faint">
      <Line d={r.capRing} tone="faint" />
    </Solid>
    <Dots points={r.dots} size={0.55} tone="hi" />
  </g>
));

const DIAL_STATIC = (
  <g key="dial-static">
    <Wire from={DIAL_ART.busFrom} via={DIAL_ART.busVia} to={DIAL_ART.busTo} tone="lo" ends="both" size={1.1} />
    <Solid paths={DIAL_ART.pedestalBase} tone="lo" crease="faint" />
    <Solid paths={DIAL_ART.post} tone="mid" crease="none" />
    <Line d={DIAL_ART.postBand} tone="faint" />
    <Solid paths={DIAL_ART.housing} tone="hi" crease="lo" />
    <Line d={DIAL_ART.knurl} tone="lo" />
    <Line d={DIAL_ART.seam} tone="faint" />
    <Line d={DIAL_ART.bezelRing} tone="lo" />
    <Line d={DIAL_ART.ticksMinor} tone="lo" />
    <Line d={DIAL_ART.ticksMajor} tone="mid" />
    <Line d={DIAL_ART.stopMarks} tone="hi" />
    <Line d={DIAL_ART.centerRing} tone="mid" />
    <Dots points={[DIAL_ART.centerDot]} size={0.65} tone="hi" />
    <FaceText transform={DIAL_ART.labelTransform} size={2.7} tone="mid" anchor="middle">
      SYNC
    </FaceText>
  </g>
);

export function SwitchboardArt() {
  return (
    <SwitchboardLive
      base={BASE}
      keyHousings={KEY_HOUSINGS}
      keyPlungers={KEY_PLUNGERS}
      bridgeBase={BRIDGE_BASE}
      bridgeRider={BRIDGE_RIDER}
      receiverWires={RECEIVER_WIRES}
      receiverModules={RECEIVER_MODULES}
      dialStatic={DIAL_STATIC}
      initialNeedle={needlePath(CHANNELS[0].dialAngle)}
    />
  );
}
