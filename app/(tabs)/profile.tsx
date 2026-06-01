import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/auth';
import { useRouter } from 'expo-router';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const BADGES = [
  { id: '1', title: 'First Lesson', icon: 'star-outline' as IconName, earned: true },
  { id: '2', title: 'Quiz Ace', icon: 'ribbon-outline' as IconName, earned: true },
  { id: '3', title: '7-Day Streak', icon: 'flame-outline' as IconName, earned: true },
  { id: '4', title: 'Community Member', icon: 'people-outline' as IconName, earned: true },
  { id: '5', title: 'State Board Ready', icon: 'school-outline' as IconName, earned: false },
  { id: '6', title: 'Business Builder', icon: 'briefcase-outline' as IconName, earned: false },
];

const CERT_PATHS = [
  { name: 'State Board Prep', pct: 65, total: 24, done: 16 },
  { name: 'Entrepreneurship', pct: 30, total: 16, done: 5 },
  { name: 'Business Branding', pct: 10, total: 12, done: 1 },
];

const SETTINGS_ITEMS: { icon: IconName; label: string }[] = [
  { icon: 'notifications-outline', label: 'Notifications' },
  { icon: 'lock-closed-outline', label: 'Privacy & Security' },
  { icon: 'help-circle-outline', label: 'Help & Support' },
  { icon: 'information-circle-outline', label: 'About CBA' },
];

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
  const earnedBadges = BADGES.filter(b => b.earned).length;

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/welcome');
  };

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.title}>Profile</Text>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* User Card */}
        <View style={s.userCard}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{initials}</Text>
          </View>
          <Text style={s.userName}>{user.name}</Text>
          <Text style={s.userEmail}>{user.email}</Text>
          <View style={s.rolePill}>
            <Text style={s.rolePillText}>
              {user.role === 'student' ? 'Student' : user.role === 'professional' ? 'Beauty Professional' : 'Admin'}
            </Text>
          </View>
          <View style={s.statsRow}>
            <View style={s.statBox}>
              <Text style={s.statValue}>65%</Text>
              <Text style={s.statLabel}>Cert Progress</Text>
            </View>
            <View style={s.statDivider} />
            <View style={s.statBox}>
              <Text style={s.statValue}>7</Text>
              <Text style={s.statLabel}>Day Streak</Text>
            </View>
            <View style={s.statDivider} />
            <View style={s.statBox}>
              <Text style={s.statValue}>{earnedBadges}</Text>
              <Text style={s.statLabel}>Badges</Text>
            </View>
          </View>
          <TouchableOpacity style={s.editBtn}>
            <Text style={s.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Certification Paths */}
        <Text style={s.sectionLabel}>Certification Paths</Text>
        {CERT_PATHS.map(path => (
          <TouchableOpacity key={path.name} style={s.certRow} activeOpacity={0.8}>
            <View style={s.certBody}>
              <View style={s.certTop}>
                <Text style={s.certName}>{path.name}</Text>
                <Text style={s.certCount}>{path.done}/{path.total} lessons</Text>
              </View>
              <View style={s.certTrack}>
                <View style={[s.certFill, { width: `${path.pct}%` as any }]} />
              </View>
            </View>
            <Text style={s.certPct}>{path.pct}%</Text>
          </TouchableOpacity>
        ))}

        {/* Badges */}
        <Text style={s.sectionLabel}>Badges</Text>
        <View style={s.badgesGrid}>
          {BADGES.map(badge => (
            <View key={badge.id} style={[s.badgeCard, !badge.earned && s.badgeCardLocked]}>
              <View style={[s.badgeIcon, !badge.earned && s.badgeIconLocked]}>
                <Ionicons name={badge.icon} size={22} color={badge.earned ? '#000' : '#ccc'} />
              </View>
              <Text style={[s.badgeTitle, !badge.earned && s.badgeTitleLocked]}>{badge.title}</Text>
              {!badge.earned && <Ionicons name="lock-closed" size={10} color="#ccc" />}
            </View>
          ))}
        </View>

        {/* Settings */}
        <Text style={s.sectionLabel}>Settings</Text>
        <View style={s.settingsList}>
          {SETTINGS_ITEMS.map((item, i) => (
            <TouchableOpacity
              key={item.label}
              style={[s.settingsItem, i === SETTINGS_ITEMS.length - 1 && { borderBottomWidth: 0 }]}
            >
              <Ionicons name={item.icon} size={20} color="#000" />
              <Text style={s.settingsLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={16} color="#ccc" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#000" />
          <Text style={s.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 24, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  title: { fontSize: 22, fontWeight: '800', color: '#000' },
  scroll: { flex: 1, paddingHorizontal: 24 },

  userCard: {
    alignItems: 'center', paddingVertical: 28,
    borderBottomWidth: 1, borderBottomColor: '#F2F2F2', marginBottom: 4,
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#000',
    alignItems: 'center', justifyContent: 'center', marginBottom: 14,
  },
  avatarText: { fontSize: 28, fontWeight: '800', color: '#fff' },
  userName: { fontSize: 22, fontWeight: '800', color: '#000', marginBottom: 4 },
  userEmail: { fontSize: 14, color: '#888', marginBottom: 12 },
  rolePill: {
    backgroundColor: '#000', paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: 20, marginBottom: 20,
  },
  rolePillText: { fontSize: 13, fontWeight: '600', color: '#fff' },
  statsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  statBox: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '900', color: '#000', marginBottom: 2 },
  statLabel: { fontSize: 11, color: '#888', fontWeight: '500' },
  statDivider: { width: 1, height: 32, backgroundColor: '#E5E5E5' },
  editBtn: {
    borderWidth: 1.5, borderColor: '#E0E0E0',
    paddingHorizontal: 24, paddingVertical: 10, borderRadius: 10,
  },
  editBtnText: { fontSize: 14, fontWeight: '600', color: '#000' },

  sectionLabel: {
    fontSize: 13, fontWeight: '700', color: '#aaa',
    textTransform: 'uppercase', letterSpacing: 1,
    marginTop: 24, marginBottom: 12,
  },

  certRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  certBody: { flex: 1 },
  certTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  certName: { fontSize: 14, fontWeight: '600', color: '#000' },
  certCount: { fontSize: 12, color: '#888' },
  certTrack: { height: 4, backgroundColor: '#E5E5E5', borderRadius: 2 },
  certFill: { height: 4, backgroundColor: '#000', borderRadius: 2 },
  certPct: { fontSize: 14, fontWeight: '800', color: '#000', minWidth: 36, textAlign: 'right' },

  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 4 },
  badgeCard: {
    width: '30%', backgroundColor: '#F7F7F7',
    borderRadius: 12, padding: 12, alignItems: 'center', gap: 6,
  },
  badgeCardLocked: { opacity: 0.4 },
  badgeIcon: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: '#E5E5E5',
    alignItems: 'center', justifyContent: 'center',
  },
  badgeIconLocked: { backgroundColor: '#F0F0F0' },
  badgeTitle: { fontSize: 10, fontWeight: '600', color: '#333', textAlign: 'center', lineHeight: 13 },
  badgeTitleLocked: { color: '#ccc' },

  settingsList: {
    borderWidth: 1, borderColor: '#F0F0F0', borderRadius: 14, overflow: 'hidden', marginBottom: 4,
  },
  settingsItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F5F5F5', backgroundColor: '#fff',
  },
  settingsLabel: { fontSize: 15, color: '#000', flex: 1 },

  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    borderWidth: 1.5, borderColor: '#E0E0E0',
    paddingVertical: 16, borderRadius: 14, marginTop: 20,
  },
  logoutText: { fontSize: 15, fontWeight: '600', color: '#000' },
});
