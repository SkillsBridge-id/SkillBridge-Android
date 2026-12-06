import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

/** @typedef {import('expo-router/js-tabs').BottomTabBarProps} BottomTabBarProps */
/** @typedef {React.ComponentProps<typeof Ionicons>['name']} IoniconName */

/** @type {Record<string, { label: string, active: IoniconName, inactive: IoniconName }>} */
const tabs = {
  home: { label: 'Home', active: 'home', inactive: 'home-outline' },
  explore: { label: 'Explore', active: 'search', inactive: 'search-outline' },
  practice: { label: 'Practice', active: 'cube', inactive: 'cube-outline' },
  profile: { label: 'Profile', active: 'person', inactive: 'person-outline' },
};

/**
 * Bottom navigation styled like the design: a white sheet with rounded top
 * corners that runs to the bottom edge of the screen.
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
            active: /** @type {IoniconName} */ ('ellipse'),
            inactive: /** @type {IoniconName} */ ('ellipse-outline'),
          };
          const label = typeof options.title === 'string' ? options.title : preset.label;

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
              <View style={[styles.itemInner, focused && styles.itemInnerActive]}>
                <Ionicons
                  color={focused ? '#15AD76' : '#94A1AA'}
                  name={focused ? preset.active : preset.inactive}
                  size={25}
                />
                <Text style={[styles.label, focused && styles.labelActive]}>{label}</Text>
              </View>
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
    paddingHorizontal: 14,
  },
  bar: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    elevation: 14,
    flexDirection: 'row',
    paddingHorizontal: 6,
    paddingTop: 8,
    shadowColor: '#0F3B31',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
  item: {
    flex: 1,
    justifyContent: 'center',
  },
  itemInner: {
    alignItems: 'center',
    borderRadius: 20,
    gap: 3,
    justifyContent: 'center',
    marginHorizontal: 3,
    marginVertical: 4,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  itemInnerActive: {
    backgroundColor: '#F4FBF8',
    elevation: 3,
    shadowColor: '#0F3B31',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  label: {
    color: '#94A1AA',
    fontSize: 12.5,
    fontWeight: '600',
  },
  labelActive: {
    color: '#15AD76',
    fontWeight: '800',
  },
});
