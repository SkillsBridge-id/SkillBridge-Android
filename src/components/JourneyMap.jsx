import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Stop } from 'react-native-svg';

export const JOURNEY_VIEWBOX_WIDTH = 320;

const TOP = 90;
const SPACING = 64;
const BOTTOM = 116;
const NODE_X = [150, 78, 190, 260, 142, 70, 184, 254];

/**
 * Canvas coordinates for every lesson node. The path is drawn through these
 * same points, so nodes always sit on the road however many there are.
 * @param {number} count
 * @returns {number[][]}
 */
export function journeyPoints(count) {
  const total = Math.max(1, count);
  return Array.from({ length: total }, (_, index) => [
    NODE_X[index % NODE_X.length],
    TOP + index * SPACING,
  ]);
}

/** Height of the scrollable map canvas in viewBox units. @param {number} count */
export function journeyHeight(count) {
  return TOP + (Math.max(1, count) - 1) * SPACING + BOTTOM;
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
      <Path d={`M${x} ${y - 6} v65`} stroke="#249D67" strokeWidth="6" />
      <Ellipse cx={x} cy={y - 25} fill="#35BC78" rx={25} ry={43} />
      <Ellipse cx={x - 15} cy={y + 1} fill="#2DB776" rx={27} ry={36} />
      <Ellipse cx={x + 15} cy={y + 5} fill="#19AB70" rx={23} ry={31} />
    </>
  );
}

/**
 * Winding landscape behind the lesson path. The canvas grows with the number of
 * chapters so the whole journey can scroll.
 *
 * @param {{ count: number }} props
 */
export function JourneyScene({ count }) {
  const points = journeyPoints(count);
  const height = journeyHeight(count);
  // Lead the road past both edges so it reads as a path continuing beyond the
  // viewport instead of a stroke with visible end caps.
  const road = smoothPath([
    [260, 38],
    ...points,
    [points[points.length - 1][0], height + 70],
  ]);

  const trees = [];
  for (let y = 176; y < height - 40; y += 186) {
    trees.push([y % 372 === 176 ? 12 : 310, y + 35]);
  }

  const hills = [];
  for (let y = 150; y < height + 160; y += 300) {
    hills.push(y);
  }

  return (
    <Svg
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      viewBox={`0 0 ${JOURNEY_VIEWBOX_WIDTH} ${height}`}
      width="100%"
      accessible={false}
    >
      <Defs>
        <LinearGradient id="journeyHill" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#D8F29F" />
          <Stop offset="1" stopColor="#91D578" />
        </LinearGradient>
      </Defs>

      <Path d="M170 100C195 48 202 12 252 0c35-9 57 7 68 18v160H0V42c61-11 92 63 170 58Z" fill="#A0E2AD" opacity={0.75} />
      <Path d="M0 38c63-3 86 46 143 51 66 6 98-15 177-1v130H0Z" fill="#CBEFA5" />

      {hills.map((y, index) => (
        <Path
          key={`hill-${y}`}
          d={`M0 ${y - 28}c80-39 177-45 320 20v300H0Z`}
          fill={index % 2 === 0 ? 'url(#journeyHill)' : '#9CDD7B'}
        />
      ))}

      {trees.map((tree) => (
        <Tree key={`tree-${tree[0]}-${tree[1]}`} tree={tree} />
      ))}

      <Path
        d={road}
        fill="none"
        opacity={0.55}
        stroke="#8CC489"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={48}
      />
      <Path
        d={road}
        fill="none"
        stroke="#FFFADE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={43}
      />
      <Path d={road} fill="none" stroke="#EDEEC9" strokeWidth={4} opacity={0.65} />
      {hills.map((y) => (
        <Path key={`grass-${y}`} d={`M235 ${y + 20}q-9-22-16-7q-4 9 16 7q5-26 15-12q5 14-15 12M88 ${y + 93}q-4-14-10-5q-2 8 10 5q4-17 9-7q2 9-9 7`} fill="#79C978" opacity={0.65} />
      ))}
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
