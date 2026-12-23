// The 32 teeth, drawn upright (roots on top). Lower teeth are the same drawings turned over in CSS.
// A mark is drawn on the tooth itself, the way a dentist charts it: a filling on the crown, a root canal down
// the roots, a gold crown, or a cross for an extraction.
export type Treatment = 'filling' | 'root' | 'crown' | 'out';
type Kind = 'molar' | 'premolar' | 'canine' | 'lateral' | 'incisor';

const shapes: Record<Kind, { w: number; roots: string[]; crown: string; canals: string; fill: string; name: string }> = {
  molar: {
    w: 60,
    name: 'molar',
    roots: [
      'M30 20C25 34 21 62 21 88H39C39 62 35 34 30 20Z',
      'M15 30C10 46 7 68 8 90H27C27 68 22 46 15 30Z',
      'M45 30C50 46 53 68 52 90H33C33 68 38 46 45 30Z',
    ],
    crown: 'M8 87C5 98 3 112 6 124C8 134 15 138 20 133C24 129 27 128 30 131C33 128 36 129 40 133C45 138 52 134 54 124C57 112 55 98 52 87C44 82.500 16 82.500 8 87Z',
    canals: 'M15 46C17 66 20 84 23 102Q30 110 37 102C40 84 43 66 45 46M30 106V34',
    fill: 'M18 108C22 101 27 105 30 104C34 102 40 101 43 108C46 115 40 121 34 119C30 117 27 122 22 120C17 118 15 113 18 108Z',
  },
  premolar: {
    w: 44,
    name: 'premolar',
    roots: ['M16 26C12 46 9 68 10 90H24C24 66 21 44 16 26Z', 'M28 26C32 46 35 68 34 90H20C20 66 23 44 28 26Z'],
    crown: 'M8 87C5 98 4 112 8 124C11 133 17 136 22 134C27 136 33 133 36 124C40 112 39 98 36 87C30 82.500 14 82.500 8 87Z',
    canals: 'M16 42C16 64 16 84 18 102Q22 109 26 102C28 84 28 64 28 42',
    fill: 'M14 109C17 103 27 103 30 109C32 116 27 121 22 120C17 121 12 116 14 109Z',
  },
  canine: {
    w: 42,
    name: 'canine',
    roots: ['M21 4C15 26 10 58 10 90H32C32 58 27 26 21 4Z'],
    crown: 'M8 86C4 99 4 111 9 121C13 129 18 135 21 139C24 135 29 129 33 121C38 111 38 99 34 86C28 81.500 14 81.500 8 86Z',
    canals: 'M21 108V16',
    fill: 'M14 111C17 105 25 105 28 111C29 118 25 124 21 125C17 124 13 118 14 111Z',
  },
  lateral: {
    w: 38,
    name: 'incisor',
    roots: ['M19 20C14 40 9 64 9 90H29C29 64 24 40 19 20Z'],
    crown: 'M7 87C4 102 4 117 5 129C6 135 9 136 19 136C29 136 32 135 33 129C34 117 34 102 31 87C26 82.500 12 82.500 7 87Z',
    canals: 'M19 112V34',
    fill: 'M12 113C14 107 24 107 26 113C27 119 24 124 19 124C14 124 11 119 12 113Z',
  },
  incisor: {
    w: 46,
    name: 'incisor',
    roots: ['M23 18C17 38 12 64 11 90H35C34 64 29 38 23 18Z'],
    crown: 'M9 87C5 102 4 118 5 130C6 136 10 137 23 137C36 137 40 136 41 130C42 118 41 102 37 87C30 82.500 16 82.500 9 87Z',
    canals: 'M23 112V32',
    fill: 'M15 113C17 106 29 106 31 113C32 120 28 125 23 125C18 125 14 120 15 113Z',
  },
};

const kindOf = (pos: number): Kind => (pos >= 6 ? 'molar' : pos >= 4 ? 'premolar' : pos === 3 ? 'canine' : pos === 2 ? 'lateral' : 'incisor');

/** Quadrants in FDI numbers, in the order they sit on the chart (facing the patient). */
export const QUADRANTS = [
  { id: 'ur', teeth: [18, 17, 16, 15, 14, 13, 12, 11] },
  { id: 'ul', teeth: [21, 22, 23, 24, 25, 26, 27, 28] },
  { id: 'lr', teeth: [48, 47, 46, 45, 44, 43, 42, 41] },
  { id: 'll', teeth: [31, 32, 33, 34, 35, 36, 37, 38] },
] as const;

export const toothWidth = (n: number) => shapes[kindOf(n % 10)].w;
export const toothName = (n: number) => shapes[kindOf(n % 10)].name;

export function Tooth({ n, mark }: { n: number; mark?: Treatment }) {
  const t = shapes[kindOf(n % 10)];
  return (
    <svg className="tooth__art" viewBox={`0 0 ${t.w} 142`} aria-hidden="true" focusable="false">
      <g className="tooth__roots">{t.roots.map((d) => <path key={d} d={d} />)}</g>
      <path className="tooth__crown" d={t.crown} data-gold={mark === 'crown' || undefined} />
      <path className="tooth__shine" d={`M${t.w * 0.24} 96C${t.w * 0.2} 104 ${t.w * 0.2} 112 ${t.w * 0.24} 120`} />
      {mark === 'root' ? <path className="tooth__canal" d={t.canals} pathLength={1} /> : null}
      {mark === 'filling' ? <path className="tooth__fill" d={t.fill} /> : null}
      {mark === 'out' ? <path className="tooth__out" d={`M4 40L${t.w - 4} 128M${t.w - 4} 40L4 128`} pathLength={1} /> : null}
    </svg>
  );
}
