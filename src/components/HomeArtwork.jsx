import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

export function HomeMascot() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 140 150" accessible={false}>
      <Defs>
        <LinearGradient id="homeLeaf" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#94DB4F" />
          <Stop offset="1" stopColor="#35AD53" />
        </LinearGradient>
        <LinearGradient id="homeFace" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFFBDD" />
          <Stop offset="1" stopColor="#F1F3BB" />
        </LinearGradient>
      </Defs>
      <Path d="M101 89c30-6 39 19 28 43l-18 11-12-32Z" fill="#009F71" />
      <Path d="M43 121c-10 8-13 21-10 29h78c5-17-2-26-15-31Z" fill="#0CB777" stroke="#65B854" strokeWidth="3" />
      <Path d="m49 127-3 23m51-24 4 24" stroke="#008C64" strokeWidth="6" />
      <Path d="M73 57C45 53 28 41 29 18c24-6 46 9 44 39Z" fill="url(#homeLeaf)" />
      <Path d="M76 52C74 24 91 10 119 15c5 22-13 38-43 37Z" fill="url(#homeLeaf)" />
      <Path d="M75 61c-1-18 8-30 24-35M73 54 49 32" stroke="#429D47" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Path d="M29 96c2-24 20-42 45-41 27-1 45 16 48 40 15 12 13 26-1 35-21 13-64 15-88 1-16-9-18-24-4-35Z" fill="#B0DE7A" />
      <Path d="M33 96c3-22 19-37 41-37 24 0 40 16 43 37 14 11 12 23 1 31-19 12-60 13-82 0-13-8-15-20-3-31Z" fill="url(#homeFace)" stroke="#79BF55" strokeWidth="3" />
      <Ellipse cx="51" cy="94" rx="5.5" ry="7" fill="#173F40" />
      <Ellipse cx="93" cy="94" rx="5.5" ry="7" fill="#173F40" />
      <Ellipse cx="42" cy="106" rx="7" ry="4" fill="#F7B08D" />
      <Ellipse cx="102" cy="106" rx="7" ry="4" fill="#F7B08D" />
      <Path d="M63 104q10 5 20 0c-1 18-19 18-20 0Z" fill="#193F3F" />
      <Path d="M66 113q7-7 14 0c-4 6-10 6-14 0Z" fill="#F18B6C" />
      <Ellipse cx="38" cy="145" rx="14" ry="12" fill="url(#homeFace)" stroke="#8AC661" strokeWidth="3" />
      <Ellipse cx="106" cy="145" rx="14" ry="12" fill="url(#homeFace)" stroke="#8AC661" strokeWidth="3" />
    </Svg>
  );
}

export function CourseArtwork() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 90 90" accessible={false}>
      <Defs>
        <LinearGradient id="chartBackground" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#C9ECF1" />
          <Stop offset="1" stopColor="#E6F6EE" />
        </LinearGradient>
        <LinearGradient id="chartBar" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#55CF99" />
          <Stop offset="1" stopColor="#00A276" />
        </LinearGradient>
      </Defs>
      <Rect width="90" height="90" rx="17" fill="url(#chartBackground)" />
      <Ellipse cx="46" cy="80" rx="39" ry="5" fill="#A7D974" />
      <Rect x="15" y="57" width="14" height="24" rx="3" fill="url(#chartBar)" />
      <Rect x="38" y="42" width="14" height="39" rx="3" fill="url(#chartBar)" />
      <Rect x="61" y="24" width="14" height="57" rx="3" fill="url(#chartBar)" />
      <Path d="m17 48 19-17c6-5 11 8 18 2l18-17m-12 1 12-1-1 12" fill="none" stroke="#9568DC" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M80 64c-8 3-7 11 0 16 7-6 7-13 0-16Z" fill="#D5E986" />
    </Svg>
  );
}

export function ChallengeArtwork() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 60 64" accessible={false}>
      <Rect x="7" y="10" width="46" height="49" rx="8" fill="#FFCB3E" />
      <Rect x="10" y="12" width="40" height="45" rx="6" fill="#F7B716" />
      <Rect x="15" y="25" width="30" height="28" rx="3" fill="#FFFEF0" />
      <Path d="M20 7v12M40 7v12" stroke="#F09A13" strokeWidth="5" strokeLinecap="round" />
      <Path d="M22 34h16M22 43h11" stroke="#F7BD2A" strokeWidth="3.5" strokeLinecap="round" />
      <Circle cx="48" cy="11" r="3" fill="#FFD75B" />
    </Svg>
  );
}
