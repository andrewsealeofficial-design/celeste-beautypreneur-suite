import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth, UserRole } from '../../context/auth';
import { useState } from 'react';

const ROLES: {
  id: UserRole;
  title: string;
  sub: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
}[] = [
  {
    id: 'student',
    title: 'Student',
    sub: 'CBA Charter Academy or Mastery Program participant',
    icon: 'school-outline',
  },
  {
    id: 'professional',
    title: 'Beauty Professional',
    sub: 'Licensed cosmetologist, esthetician, or entrepreneur',
    icon: 'cut-outline',
  },
  {
    id: 'admin',
    title: 'Staff / Admin',
    sub: 'CBA staff, board members, or administrators',
    icon: 'settings-outline',
  },
];

export default function RoleScreen() {
  const router = useRouter();
  const { setSelectedRole } = useAuth();
  const [picked, setPicked] = useState<UserRole | null>(null);

  const handleContinue = () => {
    if (!picked) return;
    setSelectedRole(picked);
    router.push('/(auth)/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#000" />
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>I am a...</Text>
          <Text style={styles.subtitle}>Select your role to personalize your experience.</Text>
        </View>

        <View style={styles.list}>
          {ROLES.map((r) => {
            const active = picked === r.id;
            return (
              <TouchableOpacity
                key={r.id}
                style={[styles.card, active && styles.cardActive]}
                onPress={() => setPicked(r.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.iconBox, active && styles.iconBoxActive]}>
                  <Ionicons name={r.icon} size={26} color={active ? '#fff' : '#000'} />
                </View>
                <View style={styles.cardBody}>
                  <Text style={[styles.cardTitle, active && styles.cardTitleActive]}>
                    {r.title}
                  </Text>
                  <Text style={[styles.cardSub, active && styles.cardSubActive]}>{r.sub}</Text>
                </View>
                {active && <Ionicons name="checkmark-circle" size={22} color="#fff" />}
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[styles.continueBtn, !picked && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={!picked}
        >
          <Text style={[styles.continueBtnText, !picked && styles.continueBtnTextDisabled]}>
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  backBtn: { padding: 20, paddingBottom: 0 },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  header: { marginBottom: 28 },
  title: { fontSize: 30, fontWeight: '800', color: '#000', marginBottom: 6 },
  subtitle: { fontSize: 15, color: '#666', lineHeight: 22 },
  list: { flex: 1, gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    gap: 14,
  },
  cardActive: { backgroundColor: '#000', borderColor: '#000' },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxActive: { backgroundColor: '#333' },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#000', marginBottom: 3 },
  cardTitleActive: { color: '#fff' },
  cardSub: { fontSize: 13, color: '#777', lineHeight: 18 },
  cardSubActive: { color: '#aaa' },
  continueBtn: {
    backgroundColor: '#000',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  continueBtnDisabled: { backgroundColor: '#E5E5E5' },
  continueBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  continueBtnTextDisabled: { color: '#999' },
});
