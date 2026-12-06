import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Stop } from 'react-native-svg';

export function SproutLogo() {
  return (
    <Svg width={142} height={100} viewBox="0 0 142 100" accessible={false}>
      <Defs>
        <LinearGradient id="logoGreen" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#29CB8E" />
          <Stop offset="1" stopColor="#00A16F" />
        </LinearGradient>
      </Defs>
      <Path d="M12 94a57 57 0 0 1 114 0h-27a30 30 0 0 0-60 0Z" fill="url(#logoGreen)" />
      <Path d="M94 48C88 27 99 11 113 15c8 10-1 27-19 33Z" fill="#B2DF65" />
      <Path d="M94 48c3-17 22-26 38-20-1 16-22 24-38 20Z" fill="#8ED35E" />
      <Path d="m93 54 17-21" fill="none" stroke="#78BE53" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  );
}

// Original vector artwork inspired by the welcome-screen reference.
// A fixed viewBox preserves the character's proportions on every screen size.
export default function WelcomeIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 360 310" accessible={false}>
      <Defs>
        <LinearGradient id="leaf" x1="0" y1="0" x2="0.8" y2="1">
          <Stop offset="0" stopColor="#BBE77E" />
          <Stop offset="1" stopColor="#36B973" />
        </LinearGradient>
        <LinearGradient id="face" x1="0" y1="0" x2="0.8" y2="1">
          <Stop offset="0" stopColor="#FFFAD9" />
          <Stop offset="1" stopColor="#F2F6BE" />
        </LinearGradient>
        <LinearGradient id="pack" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#2AC18E" />
          <Stop offset="1" stopColor="#00885F" />
        </LinearGradient>
        <LinearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#29C68C" />
          <Stop offset="1" stopColor="#079D72" />
        </LinearGradient>
      </Defs>

      {/* Soft foliage behind the little explorer. */}
      <Path d="M0 89C31 102 40 144 28 181 8 166-8 143 0 89Z" fill="#E2F7EE" />
      <Path d="M0 239C36 214 1 175 36 132c27-33 76-12 82 21 5 35-38 61-35 105Z" fill="#E9F8F1" />
      <Path d="M301 264c7-32-9-55 5-83 12-28 44-38 54-16v100Z" fill="#B6ECD5" />
      <Path d="M295 270c-1-25 6-48 27-63" stroke="#D7F4E6" strokeWidth="5" fill="none" />
      <Path d="M0 210c23-15 35 9 43 35l8 29H0Z" fill="#C9F0DC" />
      <Path d="M0 262c64-39 113-18 174 3 74-23 137-40 186-3v48H0Z" fill="url(#hill)" />

      {/* Backpack, body, and arms. */}
      <Path d="M108 155c-40-3-59 17-52 49l15 57c5 19 30 19 46 7l18-71Z" fill="url(#pack)" stroke="#21A97B" strokeWidth="4" />
      <Path d="M59 196c13-6 32-3 39 9l-3 30-24 8" fill="#129A71" stroke="#0D966D" strokeWidth="4" />
      <Path d="m76 168 12 27m-22 14 17 3" stroke="#55D4A1" strokeWidth="6" strokeLinecap="round" />
      <Path d="M136 215c-20 18-24 43-19 64h126c3-25-8-48-26-61Z" fill="url(#pack)" stroke="#6DBB63" strokeWidth="4" />
      <Path d="M235 218c22-6 36 15 35 33-1 13-12 19-25 15l-15-31Z" fill="url(#face)" stroke="#85C86A" strokeWidth="4" />
      <Path d="m142 227-8 43m96-43 9 43" stroke="#087F60" strokeWidth="9" strokeLinecap="round" />
      <Path d="M158 244c17 8 39 7 57-1l-1 29h-59Z" fill="#25B781" />
      <Ellipse cx="201" cy="250" rx="4" ry="3" fill="#B2DE6C" />

      {/* Two broad leaves and a gently curved stem. */}
      <Path d="M171 93C150 40 105 37 77 56c1 31 44 52 94 37Z" fill="url(#leaf)" stroke="#8AD175" strokeWidth="3" />
      <Path d="M78 56c33-10 61-3 81 26-31-19-53-7-81-26Z" fill="#B4DF80" />
      <Path d="M171 88c-13-40 21-76 60-71 14 23-5 62-60 71Z" fill="url(#leaf)" stroke="#95D477" strokeWidth="3" />
      <Path d="M173 107c-3-24 8-47 31-66m-32 56c-12-18-27-26-48-29" fill="none" stroke="#58B86B" strokeWidth="6" strokeLinecap="round" />

      {/* Rounded seed-shaped face with a wink and rosy cheeks. */}
      <Path d="M92 157c10-47 42-71 88-70 43-1 72 23 82 53 22 17 20 44 3 62-18 20-51 25-88 25-43 0-79-9-89-31-6-13-5-29 4-39Z" fill="#B5DE83" />
      <Path d="M102 157c9-40 36-65 77-65 39-1 66 21 77 51 21 14 22 36 6 54-17 19-50 25-84 25-37 0-68-8-79-26-8-13-6-28 3-39Z" fill="url(#face)" stroke="#80C568" strokeWidth="4" strokeLinejoin="round" />
      <Path d="M149 165c1-13 14-17 19-6" fill="none" stroke="#12494C" strokeWidth="6" strokeLinecap="round" />
      <Ellipse cx="229" cy="148" rx="9" ry="12" transform="rotate(-12 229 148)" fill="#12494C" />
      <Ellipse cx="140" cy="183" rx="12" ry="7" fill="#FFB28D" />
      <Ellipse cx="250" cy="170" rx="11" ry="7" fill="#FFB28D" />
      <Path d="M182 169c9 3 19 1 28-4 7 24-18 37-28 13Z" fill="#13494A" stroke="#13494A" strokeWidth="4" strokeLinejoin="round" />
      <Path d="M186 181c5-6 13-7 19-2-4 10-14 11-19 2Z" fill="#F68D6F" />
      <Path d="M123 220c-15 0-23 13-20 26 2 12 14 17 25 12 12-6 17-22 9-32-3-4-8-6-14-6Z" fill="url(#face)" stroke="#8ACB6B" strokeWidth="5" />

      <G stroke="#FFD74E" strokeWidth="8" strokeLinecap="round">
        <Path d="m276 100 9-17m3 29 16-9m-11 24 17 2" />
      </G>

      {/* The foreground hill lets the character peek over the button. */}
      <Circle cx="180" cy="655" r="400" fill="#F7F8F4" />
    </Svg>
  );
}
