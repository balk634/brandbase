// The posts everybody scrolls past, drawn the way everybody has seen them: sunrays, roses, gears,
// a starburst, a trophy, a phone number. All grey, and busy from edge to edge, so whatever slice of
// one is showing in the feed there is always something in it.
const C = { a: '#eceef4', b: '#dbdde7', c: '#c5c7d4', d: '#a6a9ba', e: '#7d8095', f: '#575a70', g: '#3f4257', w: '#fafbfd' };

const at = (cx: number, cy: number, r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
};
const rays = (cx: number, cy: number, n: number, r = 620) =>
  Array.from({ length: n }, (_, i) => `M${cx} ${cy}L${at(cx, cy, r, (i * 360) / n)}L${at(cx, cy, r, ((i + 0.5) * 360) / n)}Z`).join('');
const burst = (cx: number, cy: number, n: number, r1: number, r2: number) =>
  `M${Array.from({ length: n * 2 }, (_, i) => at(cx, cy, i % 2 ? r2 : r1, (i * 180) / n)).join('L')}Z`;

type TProps = { x?: number; y: number; s: number; fill?: string; line?: string; italic?: boolean; w?: number; anchor?: 'start' | 'middle'; children: string };
function T({ x = 200, y, s, fill = C.g, line, italic, w = 600, anchor = 'middle', children }: TProps) {
  return (
    <text
      x={x} y={y} fontSize={s} fontWeight={w} fontStyle={italic ? 'italic' : undefined} fill={fill} textAnchor={anchor}
      stroke={line} strokeWidth={line ? s * 0.17 : undefined} strokeLinejoin="round" paintOrder="stroke" letterSpacing="-0.02em"
    >{children}</text>
  );
}

function Rose({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill={C.e} d="M-46 8q-26 4 -40 26q30 6 46 -10zM44 14q26 0 42 22q-28 10 -46 -6z" />
      <circle r="40" fill={C.d} /><circle cx="-14" cy="-12" r="27" fill={C.c} /><circle cx="15" cy="-7" r="25" fill={C.b} />
      <circle cx="-3" cy="13" r="25" fill={C.c} /><circle r="16" fill={C.d} /><circle cx="3" cy="-3" r="8" fill={C.e} />
    </g>
  );
}
function Gear({ x, y, r, turn = 0 }: { x: number; y: number; r: number; turn?: number }) {
  return (
    <g transform={`rotate(${turn} ${x} ${y})`}>
      <path fill="none" stroke={C.d} strokeWidth={r * 0.42} strokeDasharray={`${(r * 0.42).toFixed(2)} ${(r * 0.3654).toFixed(2)}`} d={`M${x} ${y - r}a${r} ${r} 0 1 1 -0.01 0`} />
      <circle cx={x} cy={y} r={r * 0.92} fill={C.d} /><circle cx={x} cy={y} r={r * 0.42} fill={C.a} />
    </g>
  );
}
const Star = ({ x, y, r = 17, fill = C.e }: { x: number; y: number; r?: number; fill?: string }) => <path d={burst(x, y, 5, r, r * 0.42)} fill={fill} />;
const Tick = ({ y }: { y: number }) => (
  <g><circle cx="66" cy={y} r="27" fill={C.e} /><path d={`M53 ${y + 1}l10 10l18 -21`} fill="none" stroke={C.w} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Phone = ({ x, y }: { x: number; y: number }) => (
  <g><circle cx={x} cy={y} r="29" fill={C.w} /><path fill={C.f} transform={`translate(${x - 15} ${y - 15}) scale(1.25)`} d="M6.6 1 2 3c-1 7 8 19 17 20l3-4.4-6-4-3 2.400C10.500 15.800 8 12.500 7.400 10l3-2.500z" /></g>
);
const Bag = ({ x, y, s = 1, fill = C.d }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-13 0v-14a13 13 0 0 1 26 0v14" fill="none" stroke={C.f} strokeWidth="5" /><path d="M-32 0h64l6 74h-76z" fill={fill} /><path d="M-18 24h36M-18 40h24" stroke={C.w} strokeWidth="6" /></g>
);

const ART = [
  // 0 · Good Morning
  <>
    <path d={rays(200, 292, 16)} fill={C.a} /><circle cx="200" cy="292" r="104" fill={C.c} /><circle cx="200" cy="292" r="86" fill={C.w} />
    <path d="M120 180q12 -16 24 0q12 -16 24 0M250 158q9 -12 18 0q9 -12 18 0M292 196q8 -10 16 0q8 -10 16 0" fill="none" stroke={C.e} strokeWidth="5" strokeLinecap="round" />
    <path d="M0 356q90 -62 200 -12t200 -26v182h-400z" fill={C.c} /><path d="M0 408q110 -50 220 -6t180 -20v118h-400z" fill={C.d} />
    <Rose x={52} y={372} s={1.15} /><Rose x={352} y={380} s={1.2} /><Rose x={112} y={424} s={0.8} /><Rose x={296} y={428} s={0.75} />
    <T y={57} s={60} italic line={C.w}>Good Morning</T><T y={474} s={38} italic fill={C.g} line={C.w}>Have a nice day</T>
  </>,
  // 1 · Best best best
  <>
    <path d={rays(0, 0, 40, 720)} fill={C.b} /><path d="M0 0h400v84l-200 26l-200 -26z" fill={C.f} />
    <T y={62} s={38} italic fill={C.w}>Contact us today!!!</T>
    <Tick y={172} /><Tick y={244} /><Tick y={316} />
    <T x={108} y={188} s={46} anchor="start">Best Quality</T><T x={108} y={260} s={46} anchor="start">Best Price</T><T x={108} y={332} s={46} anchor="start">Best Service</T>
    <path d="M0 392l200 -20l200 20v108h-400z" fill={C.f} /><Phone x={66} y={440} /><T x={112} y={456} s={42} fill={C.w} anchor="start">98XXX XXXXX</T>
  </>,
  // 2 · Quality is our passion
  <>
    <path d="M0 0h400v84q-200 40 -400 0z" fill={C.d} /><T y={52} s={38} fill={C.g} line={C.w}>Quality is our passion</T>
    <Gear x={92} y={218} r={50} turn={8} /><Gear x={322} y={338} r={56} /><Gear x={330} y={196} r={30} turn={12} />
    <circle cx="200" cy="280" r="98" fill={C.b} stroke={C.e} strokeWidth="6" />
    <path d="M102 280h196M200 182v196M118 226q82 34 164 0M118 334q82 -34 164 0M200 182q-86 98 0 196M200 182q86 98 0 196" fill="none" stroke={C.e} strokeWidth="4" />
    <path d="M52 330q150 100 312 -92q-120 210 -312 92z" fill={C.f} />
    <path d="M0 420h400v80h-400z" fill={C.f} /><T y={470} s={27} italic fill={C.w}>Follow us for more updates</T>
  </>,
  // 3 · Mega Mega Sale
  <>
    <path d={rays(200, 206, 22)} fill={C.c} />
    <path fill={C.f} d="M30 96l16 8l-8 14zM352 74l18 -4l-4 18zM58 214l14 -10l6 16zM346 236l18 6l-12 12zM318 128l10 -14l8 14zM76 150l12 2l-6 12z" />
    <T x={54} y={300} s={50} fill={C.e}>%</T><T x={350} y={180} s={42} fill={C.e}>%</T><T x={52} y={74} s={34} fill={C.e}>%</T>
    <path d={burst(200, 206, 20, 142, 116)} fill={C.g} /><path d={burst(200, 206, 20, 124, 102)} fill={C.d} />
    <T y={204} s={64} fill={C.w} line={C.g}>50%</T><T y={262} s={56} fill={C.w} line={C.g}>OFF*</T>
    <Bag x={54} y={330} s={0.9} /><Bag x={346} y={318} s={1.02} fill={C.e} />
    <T y={372} s={16} italic w={400}>*Terms and conditions apply</T>
    <path d="M0 400h400v100h-400z" fill={C.g} /><T y={468} s={52} fill={C.w} line={C.e}>Mega Mega Sale</T>
  </>,
  // 4 · Happy Monday
  <>
    <circle cx="292" cy="196" r="58" fill={C.w} /><path d="M-20 400l130 -190l70 96l76 -124l170 218z" fill={C.d} /><path d="M110 210l-34 50l24 -8l14 14l18 -20l14 10zM256 182l-36 58l26 -10l16 16l18 -22l20 8z" fill={C.w} />
    <path d="M256 182v-46l34 11l-34 12" fill={C.f} stroke={C.f} strokeWidth="4" />
    <path d="M0 372q120 -40 220 0t180 -14v142h-400z" fill={C.e} />
    <T y={57} s={58} italic line={C.w}>Happy Monday</T>
    <T x={30} y={452} s={27} anchor="start" italic fill={C.w}>Work hard. Dream big.</T><T x={30} y={484} s={27} anchor="start" italic fill={C.w}>Stay positive.</T>
    <path d="M306 410h58v34a22 22 0 0 1 -22 22h-14a22 22 0 0 1 -22 -22z" fill={C.w} /><path d="M364 418h8a11 11 0 0 1 0 24h-8" fill="none" stroke={C.w} strokeWidth="6" /><path d="M322 400q-8 -10 0 -20M342 400q-8 -10 0 -20" fill="none" stroke={C.w} strokeWidth="4" strokeLinecap="round" />
  </>,
  // 5 · We are the No. 1
  <>
    <path d={rays(200, 196, 18)} fill={C.a} /><T y={46} s={24} italic w={500}>Your trusted partner since day one</T>
    <path d="M138 96h124v56a62 62 0 0 1 -124 0z" fill={C.e} /><path d="M138 108h-34q0 58 46 62M262 108h34q0 58 -46 62" fill="none" stroke={C.e} strokeWidth="11" /><path d="M188 206h24v34h-24zM152 240h96v26h-96z" fill={C.f} />
    <T y={170} s={64} fill={C.w}>1</T><Star x={60} y={116} r={24} /><Star x={340} y={116} r={24} /><Star x={82} y={196} /><Star x={318} y={196} /><Star x={56} y={256} r={13} /><Star x={344} y={256} r={13} />
    <path d="M0 292h400v52h-400z" fill={C.f} /><T y={327} s={27} fill={C.w}>Call now! Call now! Call now!</T>
    <Phone x={42} y={383} /><T x={82} y={396} s={34} anchor="start">98XXX XXXXX</T>
    <path d="M0 422h400v78h-400z" fill={C.d} /><T y={478} s={48} fill={C.g} line={C.w}>We are the No. 1</T>
  </>,
];

export function UsualPost({ kind }: { kind: number }) {
  return (
    <div className="post usual">
      <svg viewBox="0 0 400 500" aria-hidden="true" focusable="false">{ART[kind]}</svg>
    </div>
  );
}

/** What the tests on the page dropped: a greeting, a logo on nothing, a post sent at a random hour. */
export function DroppedArt({ i }: { i: number }) {
  return (
    <div className="post usual usual--reel">
      <svg viewBox="0 0 360 640" aria-hidden="true" focusable="false">
        {i === 0 ? <>
          <path d={rays(180, 320, 18, 760)} fill={C.a} /><Rose x={54} y={70} s={1.2} /><Rose x={312} y={64} s={1.1} /><Rose x={44} y={578} s={1.3} /><Rose x={318} y={584} s={1.25} /><Rose x={128} y={606} s={0.8} /><Rose x={236} y={34} s={0.7} />
          <T x={180} y={276} s={54} italic line={C.w}>Welcome to</T><T x={180} y={346} s={62} line={C.w}>Subah</T><T x={180} y={412} s={62} line={C.w}>Bakery!</T>
        </> : null}
        {i === 1 ? <>
          <path d="M0 0h360v640h-360z" fill={C.a} /><circle cx="180" cy="292" r="86" fill="none" stroke={C.e} strokeWidth="6" /><path d="M122 312q58 -76 116 0zM112 322h136" fill={C.d} stroke={C.e} strokeWidth="6" strokeLinejoin="round" />
          <T x={180} y={436} s={42}>Subah Bakery</T><T x={180} y={470} s={21} w={400} italic>Bakery and snacks</T>
        </> : null}
        {i === 2 ? <>
          <path d={rays(180, 0, 26, 800)} fill={C.a} /><circle cx="180" cy="232" r="112" fill={C.w} stroke={C.e} strokeWidth="12" /><path d="M180 232V152M180 232l-28 -46" stroke={C.f} strokeWidth="11" strokeLinecap="round" /><circle cx="180" cy="232" r="9" fill={C.f} />
          <T x={180} y={448} s={92} line={C.w}>11 am</T><path d="M0 512h360v128h-360z" fill={C.d} /><T x={180} y={588} s={36} fill={C.g}>New post!!</T>
        </> : null}
      </svg>
    </div>
  );
}
