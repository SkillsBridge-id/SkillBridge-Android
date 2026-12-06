import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { skillBridgeApi } from '../../api/skillbridge';
import { useAuth } from '../../auth/AuthContext';
import ApiStateBanner from '../../components/ApiStateBanner';
import { ChallengeArtwork, CourseArtwork, HomeMascot } from '../../components/HomeArtwork';
import ProgressBar from '../../components/ProgressBar';
import { useApiResource } from '../../hooks/useApiResource';

export default function HomeScreen() {
  const { isAuthenticated } = useAuth();
  const profileResource = useApiResource(skillBridgeApi.getProfile, { enabled: isAuthenticated });
  const dashboardResource = useApiResource(skillBridgeApi.getDashboard, { enabled: isAuthenticated });
  const recommendationsResource = useApiResource(skillBridgeApi.getRecommendations, { enabled: isAuthenticated });
  const policyResource = useApiResource(skillBridgeApi.getProgressionPolicy, { enabled: isAuthenticated });
  const profile = profileResource.data;
  const dashboard = dashboardResource.data;
  const progression = dashboard?.progression;
  const dailyGoal = progression?.dailyGoal;
  const recommendation = recommendationsResource.data?.recommendations[0];
  const totalXp = progression?.totalXp ?? 0;
  const thresholds = policyResource.data?.levelThresholds ?? [];
  const nextThreshold = thresholds.find((threshold) => threshold > totalXp);
  const previousThreshold = [...thresholds].reverse().find((threshold) => threshold <= totalXp) ?? 0;
  const atMaxLevel = thresholds.length > 0 && nextThreshold === undefined;
  const earnedXp = dailyGoal?.earnedXp ?? 0;
  const targetXp = dailyGoal?.targetXp ?? 0;
  const resources = [profileResource, dashboardResource, recommendationsResource, policyResource];
  const refreshing = resources.some((resource) => resource.loading);
  const error = resources.find((resource) => resource.error)?.error;
  const refresh = () => resources.forEach((resource) => resource.refresh());

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor="#0BA875" colors={['#0BA875']} />}
      >
        <View style={styles.header}>
          <View style={styles.headerCopy}>
            <Text style={styles.greeting}>Hi, {profile?.displayName || 'Learner'}!</Text>
            <Text style={styles.tagline}>Keep going to level up!</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Learning history" onPress={() => router.push('/history')} style={styles.iconButton}>
            <Ionicons color="#183A43" name="notifications-outline" size={28} />
          </Pressable>
        </View>

        <ApiStateBanner error={error} isAuthenticated={isAuthenticated} onRetry={refresh} />

        <Pressable accessibilityRole="button" accessibilityLabel="View your level and progress" onPress={() => router.push('/progress')} style={({ pressed }) => [styles.cardShadow, pressed && styles.pressed]}>
          <LinearGradient colors={['#EAF7F9', '#E2F6EC']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.levelCard}>
            <View style={styles.levelCopy}>
              <Text style={styles.levelLabel}>Level {progression?.level ?? '—'}</Text>
              <Text style={styles.levelProgress}>
                {!progression ? 'Loading progress…' : nextThreshold !== undefined
                  ? `${totalXp.toLocaleString()} / ${nextThreshold.toLocaleString()} XP`
                  : `${totalXp.toLocaleString()} XP${atMaxLevel ? ' · Max level' : ''}`}
              </Text>
              <ProgressBar label="Progress toward next level" value={atMaxLevel ? 1 : totalXp - previousThreshold} maximum={atMaxLevel ? 1 : (nextThreshold ?? previousThreshold) - previousThreshold} />
            </View>
            <View style={styles.mascot} pointerEvents="none"><HomeMascot /></View>
          </LinearGradient>
        </Pressable>

        <Pressable accessibilityRole="button" accessibilityLabel="View daily challenge" onPress={() => router.push('/progress')} style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]}>
          <View style={styles.challengeIcon}><ChallengeArtwork /></View>
          <View style={styles.actionBody}>
            <Text style={styles.actionTitle}>Daily Challenge</Text>
            <Text style={styles.actionSubtitle}>
              {!dailyGoal ? 'Your daily learning goal' : dailyGoal.completed ? 'Daily goal completed!' : `Earn ${targetXp.toLocaleString()} XP today!`}
            </Text>
            <View style={styles.miniProgressRow}>
              <View style={styles.miniTrack}><ProgressBar label="Daily XP goal" value={earnedXp} maximum={targetXp} muted /></View>
              <Text style={styles.miniCount}>{dailyGoal ? `${earnedXp} / ${targetXp}` : '—'}</Text>
            </View>
          </View>
          <Ionicons color="#29414A" name="chevron-forward" size={23} />
        </Pressable>

        <Text style={styles.sectionTitle}>Continue Learning</Text>
        <LinearGradient colors={['#EAF7F9', '#E6F6EF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.learningCard}>
          <View style={styles.courseArtwork}><CourseArtwork /></View>
          <View style={styles.courseBody}>
            <Text style={styles.courseTitle}>{recommendation?.title ?? 'Explore your next mission'}</Text>
            <Text style={styles.courseMeta} numberOfLines={2}>
              {recommendation ? recommendation.reason : 'Build your skills, one step at a time.'}
            </Text>
            <Pressable accessibilityRole="button" accessibilityLabel={recommendation ? `Continue ${recommendation.title}` : 'Explore missions'} onPress={() => router.push(recommendation ? `/mission/${recommendation.missionId}` : '/explore')} style={({ pressed }) => [styles.continueButton, pressed && styles.pressed]}>
              <LinearGradient colors={['#16BC87', '#00A773']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.continueGradient}>
                <Text style={styles.continueLabel}>{recommendation ? 'Continue' : 'Explore'}</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </LinearGradient>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#F8FBFA', flex: 1 },
  content: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 24, width: '100%', maxWidth: 600, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, gap: 8 },
  headerCopy: { flex: 1 },
  greeting: { color: '#173841', fontFamily: 'InterBold', fontSize: 27, letterSpacing: -0.9 },
  tagline: { color: '#647780', fontSize: 14, marginTop: 5 },
  iconButton: { alignItems: 'center', justifyContent: 'center', width: 44, height: 44 },
  cardShadow: { borderRadius: 26, marginBottom: 16, backgroundColor: '#E9F7F2', shadowColor: '#358C78', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 2 },
  levelCard: { borderRadius: 26, minHeight: 140, overflow: 'hidden', paddingHorizontal: 19, paddingVertical: 23, justifyContent: 'center' },
  levelCopy: { width: '60%', zIndex: 1 },
  levelLabel: { color: '#233D46', fontFamily: 'InterBold', fontSize: 23, letterSpacing: -0.7 },
  levelProgress: { color: '#304C54', fontSize: 15, fontWeight: '600', marginTop: 7, marginBottom: 14 },
  mascot: { position: 'absolute', right: -5, bottom: -5, width: '39%', height: 142 },
  actionCard: { backgroundColor: '#FFFFFF', borderRadius: 22, flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 12, gap: 10, marginBottom: 23, shadowColor: '#375E5A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 2 },
  challengeIcon: { width: 54, height: 61, backgroundColor: '#FFFCED', borderRadius: 13 },
  actionBody: { flex: 1 },
  actionTitle: { fontFamily: 'InterBold', color: '#233840', fontSize: 17, letterSpacing: -0.5 },
  actionSubtitle: { color: '#748088', fontSize: 12, marginTop: 4 },
  miniProgressRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 10 },
  miniTrack: { flex: 1 },
  miniCount: { fontSize: 12, color: '#536A75', fontWeight: '700' },
  sectionTitle: { fontFamily: 'InterBold', fontSize: 19, color: '#203740', marginBottom: 14, letterSpacing: -0.6 },
  learningCard: { borderRadius: 25, padding: 17, flexDirection: 'row', alignItems: 'flex-start', gap: 16, minHeight: 163 },
  courseArtwork: { width: 78, height: 78 },
  courseBody: { flex: 1 },
  courseTitle: { color: '#203D47', fontSize: 17, fontWeight: '600', lineHeight: 23 },
  courseMeta: { color: '#628D89', fontSize: 14, lineHeight: 20, marginTop: 4 },
  continueButton: { borderRadius: 99, overflow: 'hidden', marginTop: 13 },
  continueGradient: { alignItems: 'center', justifyContent: 'center', minHeight: 44, paddingHorizontal: 12, paddingVertical: 9 },
  continueLabel: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.75 },
});
