import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/auth';
import { useCourses, useCourseProgress, useLessonOfDay } from '../../hooks/useCourses';
import { useEvents } from '../../hooks/useEvents';
import { useRevenue } from '../../hooks/useRevenue';
import { useBusinessPlan } from '../../hooks/useBusinessPlan';
import { useMessages } from '../../hooks/useMessages';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function daysUntil(dateStr: string | null): number | null {
  if (!dateStr) return null;
  const exam = new Date(dateStr).getTime();
  const now = Date.now();
  const diff = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning,';
  if (h < 18) return 'Good afternoon,';
  return 'Good evening,';
}

// ─── Shared components ────────────────────────────────────────────────────────

function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={s.sectionHeader}>
      <Text style={s.sectionTitle}>{title}</Text>
      {action && <TouchableOpacity onPress={onAction}><Text style={s.sectionAction}>{action}</Text></TouchableOpacity>}
    </View>
  );
}

function StreakBadge({ streak }: { streak: number }) {
  return (
    <View style={s.streakBadge}>
      <Ionicons name="flame" size={16} color={streak > 0 ? '#000' : '#bbb'} />
      <Text style={[s.streakCount, streak === 0 && { color: '#bbb' }]}>{streak}</Text>
      <Text style={s.streakLabel}>Day Streak</Text>
    </View>
  );
}

function EmptyCard({ icon, title, body, cta, onPress }: {
  icon: IconName; title: string; body: string; cta: string; onPress: () => void;
}) {
  return (
    <View style={s.emptyCard}>
      <View style={s.emptyIcon}><Ionicons name={icon} size={24} color="#000" /></View>
      <Text style={s.emptyTitle}>{title}</Text>
      <Text style={s.emptyBody}>{body}</Text>
      <TouchableOpacity style={s.emptyBtn} onPress={onPress} activeOpacity={0.85}>
        <Text style={s.emptyBtnText}>{cta}</Text>
        <Ionicons name="arrow-forward" size={14} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

// ─── Student dashboard ────────────────────────────────────────────────────────

function StudentHome() {
  const router = useRouter();
  const { user } = useAuth();
  const { data: courses } = useCourses();
  const { data: progress } = useCourseProgress();
  const { data: lessonOfDay } = useLessonOfDay();

  const completedLessonIds = new Set((progress ?? []).map(p => p.lesson_id));
  const totalLessons = (courses ?? []).reduce((a, c) => a + (c.total_lessons || 0), 0);
  const completedCount = completedLessonIds.size;
  const readiness = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const daysLeft = daysUntil(user?.exam_date ?? null);

  // First course with incomplete lessons, for "Continue Learning"
  const inProgressCourse = (courses ?? []).find(c => {
    const done = (c.lessons ?? []).filter((l: any) => completedLessonIds.has(l.id)).length;
    return done > 0 && done < (c.total_lessons || 0);
  });
  const continueDone = inProgressCourse
    ? (inProgressCourse.lessons ?? []).filter((l: any) => completedLessonIds.has(l.id)).length
    : 0;

  return (
    <>
      <View style={s.greetRow}>
        <View>
          <Text style={s.greetSmall}>{greeting()}</Text>
          <Text style={s.greetName}>{user?.full_name?.split(' ')[0] || 'there'}</Text>
        </View>
        <StreakBadge streak={user?.streak_count ?? 0} />
      </View>

      {/* Certification card — shows exam countdown or prompt to set one */}
      {user?.exam_date ? (
        <View style={s.certCard}>
          <View style={s.certCircle}>
            <Text style={s.certPct}>{readiness}%</Text>
            <Text style={s.certCircleLabel}>Ready</Text>
          </View>
          <View style={s.certInfo}>
            <Text style={s.certTitle}>State Board{'\n'}Certification</Text>
            <View style={s.certTrack}>
              <View style={[s.certFill, { width: `${readiness}%` as any }]} />
            </View>
            <View style={s.certCountdown}>
              <Ionicons name="time-outline" size={13} color="#888" />
              <Text style={s.certCountdownText}>{daysLeft} days to exam</Text>
            </View>
          </View>
        </View>
      ) : (
        <TouchableOpacity style={s.setExamCard} onPress={() => router.push('/(tabs)/profile')} activeOpacity={0.85}>
          <View style={s.setExamIcon}><Ionicons name="calendar-outline" size={22} color="#fff" /></View>
          <View style={{ flex: 1 }}>
            <Text style={s.setExamTitle}>Set your exam date</Text>
            <Text style={s.setExamSub}>Start your state board countdown & readiness tracker</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#888" />
        </TouchableOpacity>
      )}

      {/* Lesson of the Day — real seeded content */}
      {lessonOfDay && (
        <TouchableOpacity style={s.dailyCard} onPress={() => router.push('/(tabs)/learn')} activeOpacity={0.85}>
          <View style={s.dailyBadge}><Text style={s.dailyBadgeText}>LESSON OF THE DAY</Text></View>
          <Text style={s.dailyTitle}>{lessonOfDay.title}</Text>
          <Text style={s.dailyMeta}>
            {lessonOfDay.duration_minutes} min · {(lessonOfDay as any).courses?.title ?? 'State Board Prep'}
          </Text>
          <View style={s.dailyFooter}>
            <View style={s.startBtn}>
              <Text style={s.startBtnText}>Start Now</Text>
              <Ionicons name="arrow-forward" size={14} color="#000" />
            </View>
          </View>
        </TouchableOpacity>
      )}

      {/* Continue Learning — real progress, or empty state for new users */}
      {completedCount > 0 && inProgressCourse ? (
        <>
          <SectionHeader title="Continue Learning" action="See all" onAction={() => router.push('/(tabs)/learn')} />
          <TouchableOpacity style={s.continueCard} activeOpacity={0.8} onPress={() => router.push('/(tabs)/learn')}>
            <View style={s.continueInfo}>
              <Text style={s.continueName}>{inProgressCourse.title}</Text>
              <View style={s.continueTrack}>
                <View style={[s.continueFill, { width: `${Math.round((continueDone / inProgressCourse.total_lessons) * 100)}%` as any }]} />
              </View>
              <Text style={s.continueMeta}>
                Lesson {continueDone} of {inProgressCourse.total_lessons} · {Math.round((continueDone / inProgressCourse.total_lessons) * 100)}% complete
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#ccc" />
          </TouchableOpacity>
        </>
      ) : (
        <>
          <SectionHeader title="Start Learning" />
          <EmptyCard
            icon="book-outline"
            title="Begin your first lesson"
            body="Your courses are ready. Complete your first lesson to start building toward certification."
            cta="Browse Courses"
            onPress={() => router.push('/(tabs)/learn')}
          />
        </>
      )}
    </>
  );
}

// ─── Professional dashboard ───────────────────────────────────────────────────

function ProfessionalHome() {
  const router = useRouter();
  const { user } = useAuth();
  const { data: revenue } = useRevenue();
  const { data: plan } = useBusinessPlan();
  const { data: messages } = useMessages();

  const score = user?.beautypreneur_score ?? 0;
  const monthRevenue = (revenue ?? []).reduce((a, r) => a + Number(r.amount), 0);
  const goal = 3000;
  const planDone = (plan ?? []).filter(p => p.is_complete).length;
  const planTotal = plan?.length ?? 8;
  const nextSection = (plan ?? []).find(p => !p.is_complete)?.section_name;
  const unread = (messages ?? []).filter(m => !m.is_read);

  return (
    <>
      <View style={s.greetRow}>
        <View>
          <Text style={s.greetSmall}>Welcome back,</Text>
          <Text style={s.greetName}>{user?.full_name?.split(' ')[0] || 'there'}</Text>
        </View>
        <StreakBadge streak={user?.streak_count ?? 0} />
      </View>

      {/* Beautypreneur Score */}
      <View style={s.scoreCard}>
        <View style={s.scoreLeft}>
          <Text style={s.scoreValue}>{score}</Text>
          <Text style={s.scoreMax}>/100</Text>
        </View>
        <View style={s.scoreRight}>
          <Text style={s.scoreTitle}>Beautypreneur Score</Text>
          <Text style={s.scoreSub}>Business readiness index</Text>
          <View style={s.scoreTrack}>
            <View style={[s.scoreFill, { width: `${score}%` as any }]} />
          </View>
          <Text style={s.scoreTip}>
            {score === 0 ? 'Complete toolkit actions to grow your score' : `Next: complete ${nextSection ?? 'a business plan section'}`}
          </Text>
        </View>
      </View>

      {/* Revenue */}
      <SectionHeader title="Revenue This Month" action="Track" onAction={() => router.push('/(tabs)/build')} />
      {monthRevenue > 0 ? (
        <View style={s.revenueCard}>
          <View style={s.revenueTop}>
            <Text style={s.revenueAmount}>${monthRevenue.toLocaleString()}</Text>
            <Text style={s.revenueGoal}>Goal: ${goal.toLocaleString()}</Text>
          </View>
          <View style={s.revenueTrack}>
            <View style={[s.revenueFill, { width: `${Math.min(100, (monthRevenue / goal) * 100)}%` as any }]} />
          </View>
          <Text style={s.revenueSub}>
            {Math.round((monthRevenue / goal) * 100)}% of monthly goal · {revenue?.length} entries
          </Text>
        </View>
      ) : (
        <EmptyCard
          icon="cash-outline"
          title="Log your first sale"
          body="Track income as you earn it. Watch your monthly revenue grow toward your goals."
          cta="Open Revenue Tracker"
          onPress={() => router.push('/(tabs)/build')}
        />
      )}

      {/* Business Plan */}
      <SectionHeader title="Business Plan" action="Open" onAction={() => router.push('/(tabs)/build')} />
      <TouchableOpacity style={s.bplanCard} activeOpacity={0.8} onPress={() => router.push('/(tabs)/build')}>
        <View style={s.bplanBar}>
          <View style={[s.bplanFill, { width: `${Math.round((planDone / planTotal) * 100)}%` as any }]} />
        </View>
        <Text style={s.bplanStatus}>{planDone} of {planTotal} sections complete</Text>
        <Text style={s.bplanNext}>{nextSection ? `Next: ${nextSection}` : 'All sections complete! 🎉'}</Text>
      </TouchableOpacity>

      {/* Quick Actions */}
      <SectionHeader title="Quick Actions" />
      <View style={s.quickGrid}>
        {([
          ['calculator-outline', 'Pricing Calc'],
          ['person-add-outline', 'New Client'],
          ['document-text-outline', 'Contracts'],
          ['calendar-outline', 'Book Appt'],
        ] as [IconName, string][]).map(([icon, label]) => (
          <TouchableOpacity key={label} style={s.quickCard} activeOpacity={0.8} onPress={() => router.push('/(tabs)/build')}>
            <Ionicons name={icon} size={22} color="#000" />
            <Text style={s.quickLabel}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Mentorship Inbox */}
      <SectionHeader title="Mentorship Inbox" action="View all" onAction={() => router.push('/(tabs)/community')} />
      {unread.length > 0 ? (
        <TouchableOpacity style={s.mentorCard} activeOpacity={0.8} onPress={() => router.push('/(tabs)/community')}>
          <View style={s.mentorAvatar}><Text style={s.mentorAvatarText}>{unread[0].sender_name?.[0] ?? 'M'}</Text></View>
          <View style={s.mentorBody}>
            <Text style={s.mentorName}>{unread[0].sender_name}</Text>
            <Text style={s.mentorMsg} numberOfLines={1}>{unread[0].content}</Text>
          </View>
          <View style={s.mentorBadge}><Text style={s.mentorBadgeText}>NEW</Text></View>
        </TouchableOpacity>
      ) : (
        <View style={s.mentorCard}>
          <View style={[s.mentorAvatar, { backgroundColor: '#E5E5E5' }]}>
            <Ionicons name="chatbubble-outline" size={18} color="#888" />
          </View>
          <View style={s.mentorBody}>
            <Text style={s.mentorName}>No messages yet</Text>
            <Text style={s.mentorMsg}>Your mentor conversations will appear here</Text>
          </View>
        </View>
      )}
    </>
  );
}

// ─── Admin dashboard ──────────────────────────────────────────────────────────

function AdminHome() {
  const router = useRouter();
  const { user } = useAuth();
  return (
    <>
      <View style={s.greetRow}>
        <View>
          <Text style={s.greetSmall}>Admin Portal</Text>
          <Text style={s.greetName}>{user?.full_name?.split(' ')[0] || 'Admin'}</Text>
        </View>
      </View>

      <SectionHeader title="Key Metrics" action="Full Report" onAction={() => router.push('/(tabs)/admin')} />
      <View style={s.kpiGrid}>
        {([
          ['48', 'Students Enrolled', '+4 this month'],
          ['12', 'Mastery Program', '+1 this week'],
          ['89%', 'Engagement', '+3% vs last month'],
          ['$8.2K', 'Grants Tracked', '2 apps pending'],
        ] as [string, string, string][]).map(([v, l, t]) => (
          <View key={l} style={s.kpiCard}>
            <Text style={s.kpiValue}>{v}</Text>
            <Text style={s.kpiLabel}>{l}</Text>
            <Text style={s.kpiTrend}>{t}</Text>
          </View>
        ))}
      </View>

      <SectionHeader title="Recent Activity" action="View all" onAction={() => router.push('/(tabs)/admin')} />
      {([
        ['person-outline', '3 new student enrollments', 'Today'],
        ['document-outline', '2 grant applications submitted', 'Yesterday'],
        ['megaphone-outline', 'Pop-up event posted to community', 'May 30'],
        ['checkmark-circle-outline', 'Module 4 quiz results exported', 'May 29'],
      ] as [IconName, string, string][]).map(([icon, text, time]) => (
        <View key={text} style={s.activityItem}>
          <View style={s.activityDot} />
          <View style={s.activityBody}>
            <Text style={s.activityText}>{text}</Text>
            <Text style={s.activityTime}>{time}</Text>
          </View>
        </View>
      ))}
    </>
  );
}

// ─── Root screen ──────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.topBar}>
        <Text style={s.logo}>CBA</Text>
        <View style={s.topRight}>
          <TouchableOpacity style={s.notifBtn}>
            <Ionicons name="notifications-outline" size={22} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {user.role === 'student' && <StudentHome />}
        {user.role === 'professional' && <ProfessionalHome />}
        {user.role === 'admin' && <AdminHome />}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  logo: { fontSize: 22, fontWeight: '900', color: '#000', letterSpacing: -1 },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  notifBtn: { position: 'relative' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 20 },

  greetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 },
  greetSmall: { fontSize: 14, color: '#888', marginBottom: 2 },
  greetName: { fontSize: 28, fontWeight: '800', color: '#000' },

  streakBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: '#F5F5F5', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20,
  },
  streakCount: { fontSize: 16, fontWeight: '900', color: '#000' },
  streakLabel: { fontSize: 12, color: '#555', fontWeight: '600' },

  certCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#000', borderRadius: 18, padding: 20,
    marginBottom: 16, gap: 18,
  },
  certCircle: {
    width: 80, height: 80, borderRadius: 40,
    borderWidth: 5, borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center', justifyContent: 'center',
  },
  certPct: { fontSize: 20, fontWeight: '900', color: '#fff', lineHeight: 22 },
  certCircleLabel: { fontSize: 9, color: '#aaa', fontWeight: '600', letterSpacing: 0.5 },
  certInfo: { flex: 1 },
  certTitle: { fontSize: 14, fontWeight: '700', color: '#fff', lineHeight: 20, marginBottom: 10 },
  certTrack: { height: 5, backgroundColor: '#333', borderRadius: 3, marginBottom: 8 },
  certFill: { height: 5, backgroundColor: '#fff', borderRadius: 3 },
  certCountdown: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  certCountdownText: { fontSize: 12, color: '#888' },

  setExamCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: '#000', borderRadius: 18, padding: 18, marginBottom: 16,
  },
  setExamIcon: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: '#333',
    alignItems: 'center', justifyContent: 'center',
  },
  setExamTitle: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 3 },
  setExamSub: { fontSize: 12, color: '#888', lineHeight: 16 },

  dailyCard: { backgroundColor: '#000', borderRadius: 18, padding: 20, marginBottom: 20 },
  dailyBadge: {
    alignSelf: 'flex-start', backgroundColor: '#222',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 10,
  },
  dailyBadgeText: { fontSize: 10, color: '#aaa', fontWeight: '700', letterSpacing: 1 },
  dailyTitle: { fontSize: 18, fontWeight: '800', color: '#fff', marginBottom: 6, lineHeight: 24 },
  dailyMeta: { fontSize: 13, color: '#888', marginBottom: 14 },
  dailyFooter: { alignItems: 'flex-end' },
  startBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10,
  },
  startBtnText: { fontSize: 13, fontWeight: '700', color: '#000' },

  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 12, marginTop: 8,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#000' },
  sectionAction: { fontSize: 13, color: '#000', fontWeight: '600', textDecorationLine: 'underline' },

  continueCard: {
    flexDirection: 'row', alignItems: 'center',
    padding: 16, backgroundColor: '#F7F7F7', borderRadius: 14,
    marginBottom: 20, gap: 12,
  },
  continueInfo: { flex: 1 },
  continueName: { fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 8 },
  continueTrack: { height: 4, backgroundColor: '#E0E0E0', borderRadius: 2, marginBottom: 6 },
  continueFill: { height: 4, backgroundColor: '#000', borderRadius: 2 },
  continueMeta: { fontSize: 12, color: '#888' },

  emptyCard: {
    backgroundColor: '#F7F7F7', borderRadius: 16, padding: 20, marginBottom: 20, alignItems: 'flex-start',
  },
  emptyIcon: {
    width: 48, height: 48, borderRadius: 12, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', marginBottom: 14,
  },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#000', marginBottom: 6 },
  emptyBody: { fontSize: 14, color: '#777', lineHeight: 20, marginBottom: 16 },
  emptyBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#000', paddingHorizontal: 16, paddingVertical: 11, borderRadius: 10,
  },
  emptyBtnText: { fontSize: 14, fontWeight: '700', color: '#fff' },

  scoreCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#000', borderRadius: 18, padding: 20,
    marginBottom: 20, gap: 16,
  },
  scoreLeft: { alignItems: 'center' },
  scoreValue: { fontSize: 44, fontWeight: '900', color: '#fff', lineHeight: 48 },
  scoreMax: { fontSize: 13, color: '#888' },
  scoreRight: { flex: 1 },
  scoreTitle: { fontSize: 15, fontWeight: '700', color: '#fff', marginBottom: 4 },
  scoreSub: { fontSize: 12, color: '#888', marginBottom: 10 },
  scoreTrack: { height: 4, backgroundColor: '#333', borderRadius: 2, marginBottom: 8 },
  scoreFill: { height: 4, backgroundColor: '#fff', borderRadius: 2 },
  scoreTip: { fontSize: 11, color: '#666' },

  revenueCard: {
    backgroundColor: '#F7F7F7', borderRadius: 14, padding: 16, marginBottom: 20,
  },
  revenueTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 },
  revenueAmount: { fontSize: 28, fontWeight: '900', color: '#000' },
  revenueGoal: { fontSize: 13, color: '#888' },
  revenueTrack: { height: 6, backgroundColor: '#E0E0E0', borderRadius: 3, marginBottom: 8 },
  revenueFill: { height: 6, backgroundColor: '#000', borderRadius: 3 },
  revenueSub: { fontSize: 12, color: '#888' },

  bplanCard: {
    backgroundColor: '#F7F7F7', borderRadius: 14, padding: 16, marginBottom: 20,
  },
  bplanBar: { height: 5, backgroundColor: '#E0E0E0', borderRadius: 3, marginBottom: 10 },
  bplanFill: { height: 5, backgroundColor: '#000', borderRadius: 3 },
  bplanStatus: { fontSize: 13, fontWeight: '600', color: '#000', marginBottom: 4 },
  bplanNext: { fontSize: 13, color: '#888' },

  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  quickCard: {
    width: '47%', backgroundColor: '#F7F7F7',
    borderRadius: 14, padding: 16, gap: 10,
  },
  quickLabel: { fontSize: 13, fontWeight: '600', color: '#000' },

  mentorCard: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, backgroundColor: '#F7F7F7', borderRadius: 14, gap: 12,
  },
  mentorAvatar: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: '#000',
    alignItems: 'center', justifyContent: 'center',
  },
  mentorAvatarText: { fontSize: 16, fontWeight: '800', color: '#fff' },
  mentorBody: { flex: 1 },
  mentorName: { fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 3 },
  mentorMsg: { fontSize: 13, color: '#777' },
  mentorBadge: {
    backgroundColor: '#000', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6,
  },
  mentorBadgeText: { fontSize: 10, fontWeight: '700', color: '#fff', letterSpacing: 0.5 },

  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  kpiCard: { width: '47%', backgroundColor: '#F7F7F7', borderRadius: 14, padding: 14 },
  kpiValue: { fontSize: 24, fontWeight: '900', color: '#000', marginBottom: 4 },
  kpiLabel: { fontSize: 12, fontWeight: '600', color: '#444', marginBottom: 3 },
  kpiTrend: { fontSize: 11, color: '#888' },

  activityItem: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 10, gap: 12 },
  activityDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#000', marginTop: 5 },
  activityBody: { flex: 1 },
  activityText: { fontSize: 14, color: '#222', fontWeight: '500', lineHeight: 20 },
  activityTime: { fontSize: 12, color: '#aaa', marginTop: 2 },
});
