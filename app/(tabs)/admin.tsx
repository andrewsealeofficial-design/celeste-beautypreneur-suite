import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/auth';
import { useRouter } from 'expo-router';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const KPIS = [
  { value: '48', label: 'Enrolled Students', trend: '+4 this month', icon: 'school-outline' as IconName },
  { value: '12', label: 'Mastery Participants', trend: '+1 this week', icon: 'ribbon-outline' as IconName },
  { value: '89%', label: 'Engagement Rate', trend: '+3% vs last month', icon: 'trending-up-outline' as IconName },
  { value: '$8.2K', label: 'Grants Tracked', trend: '2 apps pending', icon: 'cash-outline' as IconName },
];

const ATTENDANCE_REPORT = [
  { class: 'Hair Color Theory Lab', date: 'May 28', present: 14, total: 15, rate: 93 },
  { class: 'Chemical Processing', date: 'May 26', present: 13, total: 15, rate: 87 },
  { class: 'Mock State Board Exam', date: 'May 21', present: 15, total: 15, rate: 100 },
  { class: 'Sanitation Practicum', date: 'May 19', present: 11, total: 15, rate: 73 },
];

const GRANTS = [
  { name: 'Workforce Dev. Grant', amount: '$5,000', status: 'Awarded', date: 'May 1' },
  { name: 'CBA Launch Fund', amount: '$2,000', status: 'Pending', date: 'Applied Jun 1' },
  { name: 'Beauty Entrepreneur Award', amount: '$1,500', status: 'Pending', date: 'Applied May 28' },
  { name: 'Education Access Grant', amount: '$3,200', status: 'Awarded', date: 'Apr 15' },
];

const RECENT_ENROLLMENTS = [
  { name: 'Jasmine T.', program: 'Mastery Program', date: 'Today' },
  { name: 'Marcus L.', program: 'Charter Academy — Grade 10', date: 'Today' },
  { name: 'Destiny R.', program: 'Charter Academy — Grade 11', date: 'Yesterday' },
  { name: 'Aisha M.', program: 'Mastery Program', date: 'May 30' },
];

const REPORTS = [
  { icon: 'document-text-outline' as IconName, label: 'Monthly Enrollment Report' },
  { icon: 'bar-chart-outline' as IconName, label: 'KPI Summary — May 2026' },
  { icon: 'people-outline' as IconName, label: 'Attendance Summary' },
  { icon: 'cash-outline' as IconName, label: 'Grant & Funding Report' },
];

export default function AdminScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user || user.role !== 'admin') return null;

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/welcome');
  };

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <View>
          <Text style={s.title}>Admin</Text>
          <Text style={s.subtitle}>CBA Dashboard</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={s.logoutIconBtn}>
          <Ionicons name="log-out-outline" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* KPIs */}
        <Text style={s.sectionLabel}>Key Metrics</Text>
        <View style={s.kpiGrid}>
          {KPIS.map(kpi => (
            <View key={kpi.label} style={s.kpiCard}>
              <View style={s.kpiIcon}>
                <Ionicons name={kpi.icon} size={18} color="#000" />
              </View>
              <Text style={s.kpiValue}>{kpi.value}</Text>
              <Text style={s.kpiLabel}>{kpi.label}</Text>
              <Text style={s.kpiTrend}>{kpi.trend}</Text>
            </View>
          ))}
        </View>

        {/* Enrollment Queue */}
        <Text style={s.sectionLabel}>Recent Enrollments</Text>
        <View style={s.enrollCard}>
          {RECENT_ENROLLMENTS.map((enroll, i) => (
            <View key={i} style={[s.enrollRow, i === RECENT_ENROLLMENTS.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={s.enrollAvatar}>
                <Text style={s.enrollAvatarText}>{enroll.name[0]}</Text>
              </View>
              <View style={s.enrollBody}>
                <Text style={s.enrollName}>{enroll.name}</Text>
                <Text style={s.enrollProgram}>{enroll.program}</Text>
              </View>
              <Text style={s.enrollDate}>{enroll.date}</Text>
            </View>
          ))}
        </View>

        {/* Attendance */}
        <Text style={s.sectionLabel}>Attendance Reports</Text>
        {ATTENDANCE_REPORT.map((item, i) => (
          <View key={i} style={s.attendRow}>
            <View style={s.attendBody}>
              <Text style={s.attendClass}>{item.class}</Text>
              <Text style={s.attendDate}>{item.date}</Text>
            </View>
            <View style={s.attendRight}>
              <Text style={[s.attendRate, item.rate < 80 && s.attendRateLow]}>{item.rate}%</Text>
              <Text style={s.attendCount}>{item.present}/{item.total}</Text>
            </View>
          </View>
        ))}

        {/* Grant Tracking */}
        <Text style={s.sectionLabel}>Grant & Funding Tracker</Text>
        <View style={s.grantSummary}>
          <View style={s.grantSumBox}>
            <Text style={s.grantSumVal}>$8,200</Text>
            <Text style={s.grantSumLabel}>Total Awarded</Text>
          </View>
          <View style={s.grantDivider} />
          <View style={s.grantSumBox}>
            <Text style={s.grantSumVal}>$3,500</Text>
            <Text style={s.grantSumLabel}>Pending</Text>
          </View>
          <View style={s.grantDivider} />
          <View style={s.grantSumBox}>
            <Text style={s.grantSumVal}>4</Text>
            <Text style={s.grantSumLabel}>Applications</Text>
          </View>
        </View>
        {GRANTS.map((grant, i) => (
          <View key={i} style={s.grantRow}>
            <View style={s.grantBody}>
              <Text style={s.grantName}>{grant.name}</Text>
              <Text style={s.grantDate}>{grant.date}</Text>
            </View>
            <View style={s.grantRight}>
              <Text style={s.grantAmount}>{grant.amount}</Text>
              <View style={[s.grantStatus, grant.status === 'Awarded' && s.grantStatusAwarded]}>
                <Text style={[s.grantStatusText, grant.status === 'Awarded' && s.grantStatusTextAwarded]}>
                  {grant.status}
                </Text>
              </View>
            </View>
          </View>
        ))}

        {/* Reports */}
        <Text style={s.sectionLabel}>Generate Reports</Text>
        <View style={s.reportsList}>
          {REPORTS.map((report, i) => (
            <TouchableOpacity
              key={i}
              style={[s.reportRow, i === REPORTS.length - 1 && { borderBottomWidth: 0 }]}
            >
              <View style={s.reportIcon}>
                <Ionicons name={report.icon} size={18} color="#000" />
              </View>
              <Text style={s.reportLabel}>{report.label}</Text>
              <Ionicons name="download-outline" size={18} color="#888" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  title: { fontSize: 22, fontWeight: '800', color: '#000' },
  subtitle: { fontSize: 13, color: '#888', marginTop: 2 },
  logoutIconBtn: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: '#F5F5F5',
    alignItems: 'center', justifyContent: 'center',
  },
  scroll: { flex: 1, paddingHorizontal: 24 },

  sectionLabel: {
    fontSize: 13, fontWeight: '700', color: '#aaa',
    textTransform: 'uppercase', letterSpacing: 1,
    marginTop: 24, marginBottom: 12,
  },

  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiCard: { width: '47%', backgroundColor: '#F7F7F7', borderRadius: 16, padding: 14 },
  kpiIcon: {
    width: 34, height: 34, borderRadius: 8, backgroundColor: '#E5E5E5',
    alignItems: 'center', justifyContent: 'center', marginBottom: 10,
  },
  kpiValue: { fontSize: 26, fontWeight: '900', color: '#000', marginBottom: 4 },
  kpiLabel: { fontSize: 12, fontWeight: '600', color: '#444', marginBottom: 4 },
  kpiTrend: { fontSize: 11, color: '#888' },

  enrollCard: {
    borderWidth: 1, borderColor: '#F0F0F0', borderRadius: 14, overflow: 'hidden',
  },
  enrollRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#F5F5F5', gap: 12,
  },
  enrollAvatar: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#000',
    alignItems: 'center', justifyContent: 'center',
  },
  enrollAvatarText: { fontSize: 14, fontWeight: '800', color: '#fff' },
  enrollBody: { flex: 1 },
  enrollName: { fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 2 },
  enrollProgram: { fontSize: 12, color: '#888' },
  enrollDate: { fontSize: 12, color: '#aaa' },

  attendRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  attendBody: { flex: 1 },
  attendClass: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 2 },
  attendDate: { fontSize: 12, color: '#888' },
  attendRight: { alignItems: 'flex-end' },
  attendRate: { fontSize: 18, fontWeight: '900', color: '#000', marginBottom: 2 },
  attendRateLow: { color: '#888' },
  attendCount: { fontSize: 12, color: '#aaa' },

  grantSummary: {
    flexDirection: 'row', backgroundColor: '#000',
    borderRadius: 14, padding: 16, marginBottom: 16, alignItems: 'center',
  },
  grantSumBox: { flex: 1, alignItems: 'center' },
  grantSumVal: { fontSize: 18, fontWeight: '900', color: '#fff', marginBottom: 4 },
  grantSumLabel: { fontSize: 11, color: '#888', textAlign: 'center' },
  grantDivider: { width: 1, height: 36, backgroundColor: '#333' },
  grantRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  grantBody: { flex: 1 },
  grantName: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 2 },
  grantDate: { fontSize: 12, color: '#888' },
  grantRight: { alignItems: 'flex-end', gap: 4 },
  grantAmount: { fontSize: 15, fontWeight: '800', color: '#000' },
  grantStatus: {
    backgroundColor: '#F2F2F2', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6,
  },
  grantStatusAwarded: { backgroundColor: '#000' },
  grantStatusText: { fontSize: 10, fontWeight: '700', color: '#888', textTransform: 'uppercase' },
  grantStatusTextAwarded: { color: '#fff' },

  reportsList: {
    borderWidth: 1, borderColor: '#F0F0F0', borderRadius: 14, overflow: 'hidden',
  },
  reportRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F5F5F5', backgroundColor: '#fff',
  },
  reportIcon: {
    width: 36, height: 36, borderRadius: 8, backgroundColor: '#F5F5F5',
    alignItems: 'center', justifyContent: 'center',
  },
  reportLabel: { fontSize: 14, color: '#000', flex: 1 },
});
