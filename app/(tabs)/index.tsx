import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/auth';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// ─── Shared components ────────────────────────────────────────────────────────

function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={s.sectionHeader}>
      <Text style={s.sectionTitle}>{title}</Text>
      {action && <TouchableOpacity onPress={onAction}><Text style={s.sectionAction}>{action}</Text></TouchableOpacity>}
    </View>
  );
}

function CertCard({ progress, daysLeft }: { progress: number; daysLeft: number }) {
  return (
    <View style={s.certCard}>
      <View style={s.certCircle}>
        <Text style={s.certPct}>{progress}%</Text>
        <Text style={s.certCircleLabel}>Ready</Text>
      </View>
      <View style={s.certInfo}>
        <Text style={s.certTitle}>State Board{'\n'}Certification</Text>
        <View style={s.certTrack}>
          <View style={[s.certFill, { width: `${progress}%` as any }]} />
        </View>
        <View style={s.certCountdown}>
          <Ionicons name="time-outline" size={13} color="#888" />
          <Text style={s.certCountdownText}>{daysLeft} days to exam</Text>
        </View>
      </View>
    </View>
  );
}

function StreakBadge({ streak }: { streak: number }) {
  return (
    <View style={s.streakBadge}>
      <Ionicons name="flame" size={16} color="#000" />
      <Text style={s.streakCount}>{streak}</Text>
      <Text style={s.streakLabel}>Day Streak</Text>
    </View>
  );
}

function DailyLessonCard({ title, duration, category, onPress }: {
  title: string; duration: string; category: string; onPress: () => void;
}) {
  return (
    <TouchableOpacity style={s.dailyCard} onPress={onPress} activeOpacity={0.85}>
      <View style={s.dailyBadge}>
        <Text style={s.dailyBadgeText}>LESSON OF THE DAY</Text>
      </View>
      <Text style={s.dailyTitle}>{title}</Text>
      <Text style={s.dailyMeta}>{duration} · {category}</Text>
      <View style={s.dailyFooter}>
        <View style={s.startBtn}>
          <Text style={s.startBtnText}>Start Now</Text>
          <Ionicons name="arrow-forward" size={14} color="#000" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function ListItem({ icon, title, sub }: { icon: IconName; title: string; sub: string }) {
  return (
    <View style={s.listItem}>
      <View style={s.listIcon}><Ionicons name={icon} size={18} color="#000" /></View>
      <View style={s.listBody}>
        <Text style={s.listTitle}>{title}</Text>
        <Text style={s.listSub}>{sub}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color="#ccc" />
    </View>
  );
}

// ─── Student dashboard ────────────────────────────────────────────────────────

function StudentHome({ name }: { name: string }) {
  const router = useRouter();
  return (
    <>
      <View style={s.greetRow}>
        <View>
          <Text style={s.greetSmall}>Good morning,</Text>
          <Text style={s.greetName}>{name.split(' ')[0]}</Text>
        </View>
        <StreakBadge streak={7} />
      </View>

      <CertCard progress={65} daysLeft={87} />

      <DailyLessonCard
        title="Hair Porosity & Chemical Processing"
        duration="4 min"
        category="State Board Prep"
        onPress={() => router.push('/(tabs)/learn')}
      />

      <SectionHeader title="Continue Learning" action="See all" onAction={() => router.push('/(tabs)/learn')} />
      <TouchableOpacity style={s.continueCard} activeOpacity={0.8}>
        <View style={s.continueInfo}>
          <Text style={s.continueName}>State Board Cosmetology Prep</Text>
          <View style={s.continueTrack}>
            <View style={[s.continueFill, { width: '65%' }]} />
          </View>
          <Text style={s.continueMeta}>Lesson 16 of 24 · 65% complete</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color="#ccc" />
      </TouchableOpacity>

      <SectionHeader title="Upcoming" />
      <ListItem icon="create-outline" title="State Board Quiz" sub="Tomorrow, 10:00 AM" />
      <ListItem icon="people-outline" title="Mentorship Session" sub="Friday, 3:00 PM" />
      <ListItem icon="storefront-outline" title="Pop-Up Boutique" sub="June 8, 11:00 AM" />

      <SectionHeader title="Cohort Activity" />
      <View style={s.leaderRow}>
        {[
          { name: 'Tanisha R.', streak: 14, pct: 82 },
          { name: 'Maya J.', streak: 7, pct: 65 },
          { name: 'Jordan M.', streak: 5, pct: 58 },
        ].map((p, i) => (
          <View key={p.name} style={[s.leaderCard, i === 1 && s.leaderCardYou]}>
            <Text style={[s.leaderRank, i === 1 && s.leaderRankYou]}>#{i + 1}</Text>
            <Text style={[s.leaderName, i === 1 && s.leaderNameYou]}>{p.name}</Text>
            <Text style={[s.leaderStat, i === 1 && s.leaderStatYou]}>{p.streak}d · {p.pct}%</Text>
          </View>
        ))}
      </View>
    </>
  );
}

// ─── Professional dashboard ───────────────────────────────────────────────────

function ScoreCard({ score }: { score: number }) {
  return (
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
        <Text style={s.scoreTip}>+5 pts: Complete Marketing Strategy</Text>
      </View>
    </View>
  );
}

function ProfessionalHome({ name }: { name: string }) {
  const router = useRouter();
  return (
    <>
      <View style={s.greetRow}>
        <View>
          <Text style={s.greetSmall}>Welcome back,</Text>
          <Text style={s.greetName}>{name.split(' ')[0]}</Text>
        </View>
        <StreakBadge streak={4} />
      </View>

      <ScoreCard score={72} />

      <SectionHeader title="Revenue This Month" />
      <View style={s.revenueCard}>
        <View style={s.revenueTop}>
          <Text style={s.revenueAmount}>$2,400</Text>
          <Text style={s.revenueGoal}>Goal: $3,000</Text>
        </View>
        <View style={s.revenueTrack}>
          <View style={[s.revenueFill, { width: '80%' }]} />
        </View>
        <Text style={s.revenueSub}>80% of monthly goal · 12 clients served</Text>
      </View>

      <SectionHeader title="Business Plan" action="Open" onAction={() => router.push('/(tabs)/build')} />
      <View style={s.bplanCard}>
        <View style={s.bplanBar}>
          <View style={[s.bplanFill, { width: '50%' }]} />
        </View>
        <Text style={s.bplanStatus}>4 of 8 sections complete</Text>
        <Text style={s.bplanNext}>Next: Marketing Strategy</Text>
      </View>

      <SectionHeader title="Quick Actions" />
      <View style={s.quickGrid}>
        {([
          ['calculator-outline', 'Pricing Calc'],
          ['person-add-outline', 'New Client'],
          ['document-text-outline', 'Contracts'],
          ['calendar-outline', 'Book Appt'],
        ] as [IconName, string][]).map(([icon, label]) => (
          <TouchableOpacity key={label} style={s.quickCard} activeOpacity={0.8}>
            <Ionicons name={icon} size={22} color="#000" />
            <Text style={s.quickLabel}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <SectionHeader title="Mentorship Inbox">
      </SectionHeader>
      <TouchableOpacity style={s.mentorCard} activeOpacity={0.8}>
        <View style={s.mentorAvatar}><Text style={s.mentorAvatarText}>C</Text></View>
        <View style={s.mentorBody}>
          <Text style={s.mentorName}>Coach Celeste</Text>
          <Text style={s.mentorMsg}>Great progress on your business plan! Let's...</Text>
        </View>
        <View style={s.mentorBadge}><Text style={s.mentorBadgeText}>NEW</Text></View>
      </TouchableOpacity>
    </>
  );
}

// ─── Admin dashboard ──────────────────────────────────────────────────────────

function AdminHome({ name }: { name: string }) {
  const router = useRouter();
  return (
    <>
      <View style={s.greetRow}>
        <View>
          <Text style={s.greetSmall}>Admin Portal</Text>
          <Text style={s.greetName}>{name.split(' ')[0]}</Text>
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
            <View style={s.notifDot} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {user.role === 'student' && <StudentHome name={user.name} />}
        {user.role === 'professional' && <ProfessionalHome name={user.name} />}
        {user.role === 'admin' && <AdminHome name={user.name} />}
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
  notifDot: {
    position: 'absolute', top: 1, right: 1,
    width: 8, height: 8, borderRadius: 4, backgroundColor: '#000',
    borderWidth: 1.5, borderColor: '#fff',
  },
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

  listItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  listIcon: {
    width: 38, height: 38, borderRadius: 10, backgroundColor: '#F2F2F2',
    alignItems: 'center', justifyContent: 'center',
  },
  listBody: { flex: 1 },
  listTitle: { fontSize: 15, fontWeight: '600', color: '#000', marginBottom: 2 },
  listSub: { fontSize: 13, color: '#888' },

  leaderRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  leaderCard: {
    flex: 1, backgroundColor: '#F7F7F7', borderRadius: 14,
    padding: 12, alignItems: 'center', gap: 4,
  },
  leaderCardYou: { backgroundColor: '#000' },
  leaderRank: { fontSize: 11, fontWeight: '700', color: '#888' },
  leaderRankYou: { color: '#aaa' },
  leaderName: { fontSize: 12, fontWeight: '700', color: '#000', textAlign: 'center' },
  leaderNameYou: { color: '#fff' },
  leaderStat: { fontSize: 11, color: '#888' },
  leaderStatYou: { color: '#aaa' },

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
