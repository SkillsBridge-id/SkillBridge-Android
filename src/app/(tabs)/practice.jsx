import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { skillBridgeApi } from '../../api/skillbridge';
import { useAuth } from '../../auth/AuthContext';
import ApiStateBanner from '../../components/ApiStateBanner';
import { HomeMascot } from '../../components/HomeArtwork';
import {
  JOURNEY_VIEWBOX_WIDTH,
  JourneyFlag,
  JourneyScene,
  journeyHeight,
  journeyPoints,
} from '../../components/JourneyMap';
import { useApiResource } from '../../hooks/useApiResource';

const NODE_SIZE = 60;
const ACTIVE_NODE_SIZE = 74;

export default function PracticeScreen() {
  const { isAuthenticated } = useAuth();
  const { width } = useWindowDimensions();
  const missionsResource = useApiResource(skillBridgeApi.getMissions);
  const submissionsResource = useApiResource(skillBridgeApi.getSubmissions, {
    enabled: isAuthenticated,
  });

  const missions = missionsResource.data ?? [];
  const completedIds = new Set(
    (submissionsResource.data ?? [])
      .filter((submission) => submission.status === 'completed')
      .map((submission) => submission.missionId),
  );

  const completedIndexes = missions
    .map((mission, index) => (completedIds.has(mission.id) ? index : -1))
    .filter((index) => index >= 0);
  const firstIncomplete = missions.findIndex((mission) => !completedIds.has(mission.id));
  const allCompleted = missions.length > 0 && firstIncomplete === -1;
  const currentIndex = missions.length === 0 ? -1 : allCompleted ? missions.length - 1 : firstIncomplete;
  // A completed chapter unlocks everything before it, even if it is out of order.
  const unlockedThrough = Math.max(currentIndex, ...completedIndexes, 0);
  const currentMission = missions[currentIndex] ?? null;

  const points = useMemo(() => journeyPoints(missions.length || 5), [missions.length]);
  const unit = width / JOURNEY_VIEWBOX_WIDTH;
  const canvasHeight = journeyHeight(points.length) * unit;

  const scrollRef = useRef(/** @type {import('react').ComponentRef<typeof ScrollView> | null} */ (null));
  const didScroll = useRef(false);

  // Open the map at the learner's current chapter rather than the first one.
  useEffect(() => {
    if (didScroll.current || missions.length === 0) return;
    const target = points[currentIndex];
    if (!target) return;
    didScroll.current = true;
    const offset = Math.max(0, target[1] * unit - 180);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ animated: false, y: offset }));
  }, [currentIndex, missions.length, points, unit]);

  const error = missionsResource.error ?? submissionsResource.error;
  const retry = () => {
    missionsResource.refresh();
    if (isAuthenticated) submissionsResource.refresh();
  };

  return (
    <LinearGradient colors={['#13AC86', '#38BF8C', '#BBE981']} style={styles.screen}>
      <StatusBar style="light" />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.header}>
          {(
            <Pressable
              accessibilityLabel="Go back"
              accessibilityRole="button"
              hitSlop={8}
              onPress={() => {
                // router.canGoBack() during render is stale; decide at press time.
                if (router.canGoBack()) router.back();
                else router.replace('/home');
              }}
              style={styles.iconButton}
            >
              <Ionicons color="#FFFFFF" name="arrow-back" size={24} />
            </Pressable>
          )}
          <Text style={styles.headerTitle}>Learning Journey</Text>
          <Pressable
            accessibilityLabel="Learning history"
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => router.push('/history')}
            style={styles.iconButton}
          >
            <Ionicons color="#FFFFFF" name="notifications-outline" size={24} />
          </Pressable>
        </View>

        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          style={styles.scroll}
        >
          <View style={{ height: canvasHeight }}>
            <JourneyScene count={points.length} />

            <View style={[styles.mascot, { left: width * 0.66, top: 10 * unit, width: width * 0.27 }]}>
              <HomeMascot />
            </View>
            <View style={[styles.flag, { left: width * 0.87, top: 20 * unit, width: width * 0.11 }]}>
              <JourneyFlag />
            </View>

            {points.map(([x, y], index) => {
              const mission = missions[index];
              const done = Boolean(mission && completedIds.has(mission.id));
              const current = Boolean(mission) && !done && index === currentIndex;
              const locked = !mission || (!done && !current && index > unlockedThrough);
              const size = current ? ACTIVE_NODE_SIZE : NODE_SIZE;
              const stateLabel = !mission
                ? 'Locked lesson'
                : done
                  ? 'Completed lesson'
                  : current
                    ? 'Current lesson'
                    : locked
                      ? 'Locked lesson'
                      : 'Available lesson';

              return (
                <Pressable
                  key={mission?.id ?? `placeholder-${index}`}
                  accessibilityLabel={mission ? `${mission.title}, ${stateLabel}` : stateLabel}
                  accessibilityRole="button"
                  accessibilityState={{ disabled: locked }}
                  disabled={locked}
                  hitSlop={6}
                  onPress={() => mission && router.push(`/mission/${mission.id}`)}
                  style={[
                    styles.node,
                    {
                      height: size,
                      left: x * unit - size / 2,
                      top: y * unit - size / 2,
                      width: size,
                    },
                    current && styles.nodeCurrent,
                    done && styles.nodeDone,
                    locked && styles.nodeLocked,
                    Boolean(mission) && !done && !current && !locked && styles.nodeAvailable,
                  ]}
                >
                  <Ionicons
                    color={done || locked || current ? '#FFFFFF' : '#15AD76'}
                    name={done ? 'checkmark' : locked ? 'lock-closed' : 'book'}
                    size={current ? 32 : done ? 28 : locked ? 26 : 24}
                  />
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        {error ? (
          <View style={styles.bannerWrap}>
            <ApiStateBanner error={error} isAuthenticated={isAuthenticated} onRetry={retry} />
          </View>
        ) : null}

        <View style={styles.chapterCard}>
          <View style={styles.chapterRow}>
            <View style={styles.chapterIcon}>
              <Ionicons color="#15AD76" name="book" size={22} />
            </View>
            <View style={styles.chapterCopy}>
              <Text style={styles.chapterLabel}>
                {currentMission ? `Chapter ${currentIndex + 1} of ${missions.length}` : 'Learning Journey'}
              </Text>
              <Text numberOfLines={1} style={styles.chapterTitle}>
                {currentMission?.title ??
                  (missionsResource.loading ? 'Loading chapters…' : 'No chapters available yet')}
              </Text>
            </View>
          </View>
          <Pressable
            accessibilityLabel={currentMission && allCompleted ? 'Review chapter' : 'Start chapter'}
            accessibilityRole="button"
            accessibilityState={{ disabled: !currentMission }}
            disabled={!currentMission}
            onPress={() => currentMission && router.push(`/mission/${currentMission.id}`)}
            style={({ pressed }) => [
              styles.startButton,
              !currentMission && styles.startButtonDisabled,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons color="#FFFFFF" name="play" size={16} />
            <Text style={styles.startLabel}>{allCompleted ? 'Review' : 'Start'}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 6,
  },
  iconButton: {
    alignItems: 'center',
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  scroll: { flex: 1 },
  scrollContent: { paddingTop: 0, paddingBottom: 8 },
  mascot: { aspectRatio: 140 / 150, position: 'absolute' },
  flag: { aspectRatio: 44 / 110, position: 'absolute' },
  node: {
    alignItems: 'center',
    borderRadius: 999,
    justifyContent: 'center',
    position: 'absolute',
  },
  nodeCurrent: {
    backgroundColor: '#13B580',
    borderColor: '#FFFFFF',
    borderWidth: 5,
    elevation: 4,
    shadowColor: '#14513B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
  },
  nodeDone: {
    backgroundColor: '#15AD76',
    borderColor: '#0E9A68',
    borderWidth: 3,
  },
  nodeAvailable: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DCEDE5',
    borderWidth: 3,
  },
  nodeLocked: {
    backgroundColor: '#B4C0C5',
    borderColor: '#FFFFFF',
    borderWidth: 5,
    elevation: 3,
    shadowColor: '#4E7659',
    shadowOpacity: 0.14,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  bannerWrap: { paddingHorizontal: 16 },
  chapterCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    elevation: 8,
    marginBottom: 16,
    marginHorizontal: 18,
    marginTop: 8,
    padding: 17,
    shadowColor: '#14513B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
  },
  chapterRow: { alignItems: 'center', flexDirection: 'row' },
  chapterIcon: {
    alignItems: 'center',
    backgroundColor: '#DFF5EC',
    borderRadius: 12,
    height: 42,
    justifyContent: 'center',
    marginRight: 10,
    width: 42,
  },
  chapterCopy: { flex: 1 },
  chapterLabel: { color: '#65777D', fontSize: 13 },
  chapterTitle: { color: '#1F3239', fontSize: 15, fontWeight: '700', marginTop: 3 },
  startButton: {
    alignItems: 'center',
    backgroundColor: '#00AF7C',
    borderRadius: 99,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 12,
    paddingVertical: 14,
  },
  startButtonDisabled: { opacity: 0.6 },
  startLabel: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});
