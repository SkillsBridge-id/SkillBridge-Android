import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

/** @typedef {import('expo-router/js-tabs').BottomTabBarProps} BottomTabBarProps */
/** @typedef {React.ComponentProps<typeof Ionicons>['name']} IoniconName */

/** @type {Record<string, { label: string, icon: IoniconName }>} */
const tabs = {
  home: { label: 'Home', icon: 'home' },
  explore: { label: 'Explore', icon: 'search' },
  practice: { label: 'Practice', icon: 'cube' },
  profile: { label: 'Profile', icon: 'person' },
};

const ACTIVE_COLOR = '#15AD76';
const INACTIVE_COLOR = '#9AA6B2';

/**
 * Bottom navigation styled like the design: a white sheet with rounded top
 * corners that runs to the bottom edge of the screen. The selected tab only
 * changes colour; there is no raised pill or pop animation.
 *
 * @param {BottomTabBarProps} props
 */
export default function FloatingTabBar({ state, descriptors, emitter, navigateToTab, insets }) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const options = descriptors[route.key]?.options ?? {};
          const preset = tabs[route.name] ?? {
            label: route.name,
            icon: /** @type {IoniconName} */ ('ellipse'),
          };
          const label = typeof options.title === 'string' ? options.title : preset.label;
          const color = focused ? ACTIVE_COLOR : INACTIVE_COLOR;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) navigateToTab(route.key);
          };

          const onLongPress = () => {
            emitter.emit({ type: 'tabLongPress', target: route.key });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              accessibilityRole="tab"
              accessibilityState={focused ? { selected: true } : {}}
              hitSlop={4}
              onLongPress={onLongPress}
              onPress={onPress}
              style={styles.item}
            >
              <Ionicons color={color} name={preset.icon} size={28} />
              <Text style={[styles.label, { color }]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'transparent',
  },
  bar: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    elevation: 14,
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingTop: 10,
    shadowColor: '#0F3B31',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
  item: {
    alignItems: 'center',
    flex: 1,
    gap: 3,
    justifyContent: 'center',
    paddingHorizontal: 4,
    paddingVertical: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
