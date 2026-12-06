import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

/** Decorative vector thumbnails selected by mission subject. @param {{ title: string }} props */
export default function ExploreArtwork({ title }) {
  const subject = title.toLowerCase();
  const variant = /data|sql|analytics|metric|database|decision/.test(subject) ? 'chart'
    : /business|entrepreneur|idea|strategy|plan|design/.test(subject) ? 'idea' : 'people';
  return (
    <Svg width="100%" height="100%" viewBox="0 0 72 72" accessible={false}>
      <Defs>
        <LinearGradient id="exploreTile" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={variant === 'chart' ? '#DDF5FA' : variant === 'idea' ? '#FFFBE6' : '#E8F8F1'} />
          <Stop offset="1" stopColor="#F4FBF8" />
        </LinearGradient>
        <LinearGradient id="exploreBulb" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FFE96C" />
          <Stop offset="1" stopColor="#F8BE19" />
        </LinearGradient>
        <LinearGradient id="explorePurple" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#B69AF4" />
          <Stop offset="1" stopColor="#8F5DD9" />
        </LinearGradient>
      </Defs>
      <Rect width="72" height="72" rx="15" fill="url(#exploreTile)" />
      {variant === 'chart' ? <>
        <Ellipse cx="36" cy="61" rx="28" ry="3" fill="#BFE5D5" />
        <Rect x="13" y="43" width="12" height="18" rx="2" fill="#26C394" />
        <Rect x="30" y="32" width="12" height="29" rx="2" fill="#64B1DE" />
        <Rect x="47" y="16" width="12" height="45" rx="2" fill="url(#explorePurple)" />
        <Path d="m14 37 13-11 12 2 16-15m-9 0h9v9" fill="none" stroke="#9568DE" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </> : variant === 'idea' ? <>
        <Path d="M25 48c-1-7-11-11-9-23 1-10 9-17 20-17s20 8 20 19c0 10-9 14-10 21Z" fill="url(#exploreBulb)" />
        <Path d="M24 24c1-5 5-8 10-8" stroke="#FFF5AB" strokeWidth="4" strokeLinecap="round" fill="none" />
        <Path d="m30 32 5 7v11m7-18-7 7" stroke="#F3A91B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <Rect x="25" y="47" width="21" height="12" rx="4" fill="#27BEA1" />
        <Path d="M28 53h15m-12 8h9" stroke="#168C85" strokeWidth="3" strokeLinecap="round" />
        <Path d="m8 22-4-2m9-12-3-3m49 4 3-3m1 17 5-1M36 3V0" stroke="#FFD34C" strokeWidth="3" strokeLinecap="round" />
      </> : <>
        <Ellipse cx="36" cy="58" rx="27" ry="3" fill="#CDEADF" />
        <Path d="M8 55c2-11 7-22 16-22s16 11 18 22Z" fill="#9BDAC5" />
        <Circle cx="24" cy="27" r="9" fill="#AFE5D3" />
        <Path d="M32 56c2-10 7-21 15-21s15 10 17 21Z" fill="#8BD2BB" />
        <Circle cx="47" cy="30" r="8" fill="#B5E9D5" />
        <Path d="M13 14h17q4 0 4 4v6H23l-5 4v-4h-5Z" fill="#A2E1CD" />
        <Path d="M44 14h13q4 0 3 4l-3 8H45l-5 3 2-7Z" fill="#F4D578" />
      </>}
    </Svg>
  );
}
