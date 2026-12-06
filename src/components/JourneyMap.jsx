import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Stop } from 'react-native-svg';

export const JOURNEY_VIEWBOX = { width: 320, height: 430 };

const LAYOUT = [
  [176, 58],
  [124, 122],
  [190, 182],
  [124, 242],
  [192, 302],
  [128, 360],
];

/**
 * Canvas coordinates for each lesson node. The path is drawn through these same
 * points, so nodes always sit on the road however many there are.
 * @param {number} count
 * @returns {number[][]}
 */
export function journeyPoints(count) {
  return LAYOUT.slice(0, Math.max(1, Math.min(count, LAYOUT.length)));
}

/**
 * Catmull-Rom spline through the points, converted to cubic beziers.
 * @param {number[][]} points
 */
export function smoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M${points[0][0]} ${points[0][1]}`;

  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/** @param {{ tree: number[] }} props */
function Tree({ tree: [x, y] }) {
  return (
    <>
      <Path d={`M${x} ${y} v26`} stroke="#4E9E5E" strokeWidth="5" strokeLinecap="round" />
      <Circle cx={x} cy={y - 4} fill="#57B467" r={19} />
      <Circle cx={x - 12} cy={y + 8} fill="#4AA45C" r={13} />
      <Circle cx={x + 13} cy={y + 9} fill="#63BE72" r={12} />
    </>
  );
}

/** Winding landscape behind the lesson path. @param {{ count: number }} props */
export function JourneyScene({ count }) {
  const road = smoothPath(journeyPoints(count));

  return (
    <Svg
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      viewBox={`0 0 ${JOURNEY_VIEWBOX.width} ${JOURNEY_VIEWBOX.height}`}
      width="100%"
      accessible={false}
    >
      <Defs>
        <LinearGradient id="journeyHill" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#96DC9C" />
          <Stop offset="1" stopColor="#5FBE7C" />
        </LinearGradient>
      </Defs>

      <Ellipse cx={70} cy={54} fill="#FFFFFF" opacity={0.35} rx={30} ry={12} />
      <Ellipse cx={96} cy={48} fill="#FFFFFF" opacity={0.3} rx={20} ry={9} />
      <Ellipse cx={258} cy={104} fill="#FFFFFF" opacity={0.25} rx={26} ry={10} />

      <Path d="M0 168c58-44 128-30 178-16 52 15 94 6 142-22v300H0Z" fill="#87D293" opacity={0.75} />
      <Path d="M0 236c62-40 124-18 176 6 56 26 104 12 144-14v202H0Z" fill="url(#journeyHill)" />

      <Tree tree={[44, 176]} />
      <Tree tree={[276, 250]} />
      <Tree tree={[38, 350]} />
      <Tree tree={[262, 372]} />
      <Ellipse cx={110} cy={402} fill="#4EA95F" rx={26} ry={13} />
      <Ellipse cx={196} cy={416} fill="#57B467" rx={32} ry={14} />

      <Path d={road} fill="none" stroke="#8CC489" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
      <Path d={road} fill="none" stroke="#FDF8E7" strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** Purple pennant the mascot holds at the top of the path. */
export function JourneyFlag() {
  return (
    <Svg height="100%" viewBox="0 0 44 110" width="100%" accessible={false}>
      <Path d="M10 106V12" stroke="#2F8E63" strokeLinecap="round" strokeWidth="4" />
      <Path d="M11 14h26l-6 8 6 8H11Z" fill="#8A5BE0" />
      <Circle cx="10" cy="12" fill="#2F8E63" r="3.5" />
    </Svg>
  );
}
