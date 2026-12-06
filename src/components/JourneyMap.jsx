import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Stop } from 'react-native-svg';

export const JOURNEY_VIEWBOX_WIDTH = 320;

const TOP = 64;
const SPACING = 96;
const BOTTOM = 116;
const LEFT_X = 124;
const RIGHT_X = 194;

/**
 * Canvas coordinates for every lesson node. The path is drawn through these
 * same points, so nodes always sit on the road however many there are.
 * @param {number} count
 * @returns {number[][]}
 */
export function journeyPoints(count) {
  const total = Math.max(1, count);
  return Array.from({ length: total }, (_, index) => [
    index % 2 === 0 ? RIGHT_X : LEFT_X,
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
      <Path d={`M${x} ${y} v26`} stroke="#4E9E5E" strokeWidth="5" strokeLinecap="round" />
      <Circle cx={x} cy={y - 4} fill="#57B467" r={19} />
      <Circle cx={x - 12} cy={y + 8} fill="#4AA45C" r={13} />
      <Circle cx={x + 13} cy={y + 9} fill="#63BE72" r={12} />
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
    [points[0][0], points[0][1] - 130],
    ...points,
    [points[points.length - 1][0], height + 70],
  ]);

  const trees = [];
  for (let y = 176; y < height - 40; y += 186) {
    trees.push([y % 372 === 176 ? 44 : 272, y]);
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
          <Stop offset="0" stopColor="#96DC9C" />
          <Stop offset="1" stopColor="#5FBE7C" />
        </LinearGradient>
      </Defs>

      {[0, 190, 380, 570, 760].map((y) => (
        <Ellipse
          key={`cloud-${y}`}
          cx={y % 380 === 0 ? 74 : 250}
          cy={48 + y}
          fill="#FFFFFF"
          opacity={0.22}
          rx={28}
          ry={11}
        />
      ))}

      {hills.map((y, index) => (
        <Path
          key={`hill-${y}`}
          d={`M0 ${y + 18}c58-44 128-30 178-16 52 15 94 6 142-22v300H0Z`}
          fill={index % 2 === 0 ? '#87D293' : 'url(#journeyHill)'}
          opacity={index % 2 === 0 ? 0.7 : 1}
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
        strokeWidth={46}
      />
      <Path
        d={road}
        fill="none"
        stroke="#FDF8E7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={38}
      />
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
