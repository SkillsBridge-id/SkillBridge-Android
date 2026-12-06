import { StyleSheet, View } from 'react-native';

/** @param {{ value: number, maximum: number, label: string, muted?: boolean }} props */
export default function ProgressBar({ value, maximum, label, muted = false }) {
  const percent = Number.isFinite(value) && Number.isFinite(maximum) && maximum > 0
    ? Math.max(0, Math.min(100, (value / maximum) * 100))
    : 0;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(percent) }}
      style={[styles.track, muted && styles.muted]}
    >
      <View style={[styles.fill, { width: `${percent}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 11, borderRadius: 99, backgroundColor: '#CBEAE3', overflow: 'hidden', width: '100%' },
  muted: { backgroundColor: '#EBEFF1', height: 10 },
  fill: { height: '100%', borderRadius: 99, backgroundColor: '#14B581' },
});
