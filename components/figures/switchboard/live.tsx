'use client';

import * as React from 'react';
import { IsoFigure, Plate } from '../../iso/react/draw';
import { asksForStillness, follow, spring, useInView, useLoop, useReadout, type Spring } from '../../iso/react/live';
import { translateAlong } from '../../iso/iso-kit';
import { CHANNELS, KEY_TRAVEL, RIDER_STOPS } from './model';
import { HEIGHT, WIDTH, needlePath, P } from './view';

interface Props {
  base: React.ReactNode;
  keyHousings: React.ReactNode[];
  keyPlungers: React.ReactNode[];
  bridgeBase: React.ReactNode;
  bridgeRider: React.ReactNode;
  receiverWires: React.ReactNode[];
  receiverModules: React.ReactNode[];
  dialStatic: React.ReactNode;
  initialNeedle: string;
}

const TOUR_INTERVAL = 2.8;
const IDLE_RESUME = 4200;

export function SwitchboardLive(props: Props) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const inView = useInView(anchor);
  const [selected, setSelected] = React.useState(0);
  const selectedRef = React.useRef(0);
  const touringRef = React.useRef(true);
  const clockRef = React.useRef(0);
  const idleTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const plungerRefs = React.useRef<(SVGGElement | null)[]>([null, null, null]);
  const receiverRefs = React.useRef<(SVGGElement | null)[]>([null, null, null]);
  const wireRefs = React.useRef<(SVGGElement | null)[]>([null, null, null]);
  const riderRef = React.useRef<SVGGElement | null>(null);
  const needleRef = React.useRef<SVGPathElement | null>(null);

  const keySprings = React.useRef<Spring[]>([
    { at: KEY_TRAVEL, rate: 0 },
    { at: 0, rate: 0 },
    { at: 0, rate: 0 },
  ]);
  const riderY = React.useRef<number>(RIDER_STOPS[0]);
  const needleDeg = React.useRef<number>(CHANNELS[0].dialAngle);

  const syncDom = React.useCallback(
    (activeIdx: number) => {
      for (let i = 0; i < 3; i++) {
        const p = plungerRefs.current[i];
        if (p) {
          p.setAttribute('transform', translateAlong(P, [0, 0, keySprings.current[i].at]));
          const firstSolid = p.querySelector('.iso-solid');
          if (firstSolid) {
            if (i === activeIdx) firstSolid.setAttribute('data-lit', '');
            else firstSolid.removeAttribute('data-lit');
          }
        }
        const rm = receiverRefs.current[i];
        if (rm) {
          const cap = rm.querySelectorAll('.iso-solid')[1];
          if (cap) {
            if (i === activeIdx) cap.setAttribute('data-lit', '');
            else cap.removeAttribute('data-lit');
          }
        }
        const rw = wireRefs.current[i];
        if (rw) {
          const wire = rw.querySelector('.iso-wire');
          const line = rw.querySelector('.iso-line');
          if (wire) wire.setAttribute('data-tone', i === activeIdx ? 'lit' : 'mid');
          if (line) line.setAttribute('data-tone', i === activeIdx ? 'lit' : 'mid');
        }
      }
      if (riderRef.current) {
        riderRef.current.setAttribute('transform', translateAlong(P, [0, riderY.current, 0]));
      }
      if (needleRef.current) {
        needleRef.current.setAttribute('d', needlePath(needleDeg.current));
      }
      say(CHANNELS[activeIdx].readout);
    },
    [say],
  );

  const kick = useLoop((dt, calm) => {
    if (calm) {
      touringRef.current = false;
    } else if (touringRef.current) {
      clockRef.current += dt;
      const autoIdx = Math.floor(clockRef.current / TOUR_INTERVAL) % CHANNELS.length;
      if (autoIdx !== selectedRef.current) {
        selectedRef.current = autoIdx;
        setSelected(autoIdx);
      }
    }

    const active = selectedRef.current;
    let settled = !touringRef.current || calm;

    for (let i = 0; i < 3; i++) {
      const wantZ = i === active ? KEY_TRAVEL : 0;
      const done = spring(keySprings.current[i], wantZ, dt, 340, 24, calm);
      if (!done) settled = false;
    }

    const wantY = RIDER_STOPS[active];
    riderY.current = follow(riderY.current, wantY, dt, 0.14, calm);
    if (riderY.current !== wantY) settled = false;

    const wantDeg = CHANNELS[active].dialAngle;
    needleDeg.current = follow(needleDeg.current, wantDeg, dt, 0.15, calm);
    if (needleDeg.current !== wantDeg) settled = false;

    syncDom(active);
    return !settled;
  }, inView);

  const selectChannel = React.useCallback(
    (index: number) => {
      touringRef.current = false;
      selectedRef.current = index;
      setSelected(index);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (!asksForStillness()) {
        idleTimerRef.current = setTimeout(() => {
          touringRef.current = true;
          clockRef.current = selectedRef.current * TOUR_INTERVAL;
          kick();
        }, IDLE_RESUME);
      }
      kick();
    },
    [kick],
  );

  React.useEffect(() => {
    syncDom(selectedRef.current);
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [syncDom]);

  const onStageKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === '1') {
      selectChannel(0);
    } else if (e.key === '2') {
      selectChannel(1);
    } else if (e.key === '3') {
      selectChannel(2);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      selectChannel((selected + 1) % CHANNELS.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      selectChannel((selected + CHANNELS.length - 1) % CHANNELS.length);
    }
  };

  return (
    <div className="switchboard">
      <Plate
        fig="FIG 01"
        title="FRONT → OFFICE ROUTING BAY"
        hint="CHOOSE CHANNEL 01 TO 03"
        readout={CHANNELS[0].readout}
        keys={[
          { mark: 'lit', label: 'Active channel and back-office terminal' },
          { mark: 'raised', label: 'Counter bridge and plunger keys' },
        ]}
        caption="Choose a channel or press 1 to 3: pressing a website key routes slots, uploads or edits straight across the bridge into your back office."
      >
        <div
          className="switchboard__stage"
          ref={anchor}
          tabIndex={0}
          role="region"
          aria-label="Interactive front-to-office routing switchboard. Press 1, 2, or 3, or use arrow keys to route channels."
          onKeyDown={onStageKey}
        >
        <IsoFigure width={WIDTH} height={HEIGHT} label="Isometric routing switchboard wiring front-of-house website channels across the counter bridge to the back-office calendar, patient record database and CMS.">
          {props.base}
          {[0, 1, 2].map((i) => (
            <g
              key={`slot-${i}`}
              className="switchboard__slot"
              onClick={() => selectChannel(i)}
            >
              {props.keyHousings[i]}
              <g
                ref={(el) => {
                  plungerRefs.current[i] = el;
                }}
                transform={i === 0 ? translateAlong(P, [0, 0, KEY_TRAVEL]) : undefined}
              >
                {props.keyPlungers[i]}
              </g>
            </g>
          ))}
          {props.bridgeBase}
          <g ref={riderRef} transform={translateAlong(P, [0, RIDER_STOPS[0], 0])}>
            {props.bridgeRider}
          </g>
          {[0, 1, 2].map((i) => (
            <g
              key={`rec-${i}`}
              className="switchboard__slot"
              onClick={() => selectChannel(i)}
            >
              <g
                ref={(el) => {
                  wireRefs.current[i] = el;
                }}
              >
                {props.receiverWires[i]}
              </g>
              <g
                ref={(el) => {
                  receiverRefs.current[i] = el;
                }}
              >
                {props.receiverModules[i]}
              </g>
            </g>
          ))}
          {props.dialStatic}
          <path ref={needleRef} className="iso-line" data-tone="lit" data-free="start" d={props.initialNeedle} style={{ strokeWidth: 1.15 }} />
        </IsoFigure>
        </div>
      </Plate>

      <div className="switchboard__controls" role="group" aria-label="Select route">
        {CHANNELS.map((ch, i) => (
          <button
            key={ch.id}
            type="button"
            className="chip switchboard__btn"
            aria-pressed={selected === i}
            onClick={() => selectChannel(i)}
          >
            <span className="recorded">{ch.keyLabel}</span>
            <span>{ch.trigger}</span>
            <span className="switchboard__arrow recorded" aria-hidden="true">→</span>
            <span className="switchboard__dest">{ch.destination}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
