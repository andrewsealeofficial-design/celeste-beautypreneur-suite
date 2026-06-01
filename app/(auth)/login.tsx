import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/auth';
import { useState } from 'react';

const ROLE_LABELS: Record<string, string> = {
  student: 'Student',
  professional: 'Beauty Professional',
  admin: 'Staff / Admin',
};

export default function LoginScreen() {
  const router = useRouter();
  const { login, selectedRole } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const handleLogin = () => {
    login(email);
    router.replace('/(tabs)/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            {selectedRole && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{ROLE_LABELS[selectedRole]}</Text>
              </View>
            )}
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subtitle}>Welcome back to CBA</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor="#bbb"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View>
                <TextInput
                  style={[styles.input, { paddingRight: 48 }]}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor="#bbb"
                  secureTextEntry={!showPw}
                />
                <TouchableOpacity
                  style={styles.eyeBtn}
                  onPress={() => setShowPw(!showPw)}
                >
                  <Ionicons
                    name={showPw ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#999"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.forgotRow}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.demoNote}>
            <Ionicons name="flash-outline" size={15} color="#666" />
            <Text style={styles.demoText}>
              Demo mode — tap Sign In to explore without credentials
            </Text>
          </View>

          <TouchableOpacity style={styles.signInBtn} onPress={handleLogin} activeOpacity={0.85}>
            <Text style={styles.signInBtnText}>Sign In</Text>
          </TouchableOpacity>

          <View style={styles.signUpRow}>
            <Text style={styles.signUpText}>Don't have an account?</Text>
            <TouchableOpacity>
              <Text style={styles.signUpLink}> Request Access</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  backBtn: { padding: 20, paddingBottom: 0 },
  content: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40 },
  header: { marginBottom: 32 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F2F2F2',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 14,
  },
  badgeText: { fontSize: 13, fontWeight: '600', color: '#333' },
  title: { fontSize: 30, fontWeight: '800', color: '#000', marginBottom: 6 },
  subtitle: { fontSize: 15, color: '#777' },
  form: { gap: 20, marginBottom: 24 },
  field: { gap: 8 },
  label: { fontSize: 14, fontWeight: '600', color: '#000' },
  input: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000',
  },
  eyeBtn: { position: 'absolute', right: 14, top: 14 },
  forgotRow: { alignItems: 'flex-end' },
  forgotText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    textDecorationLine: 'underline',
  },
  demoNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F7F7F7',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  demoText: { fontSize: 13, color: '#666', flex: 1, lineHeight: 18 },
  signInBtn: {
    backgroundColor: '#000',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 20,
  },
  signInBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  signUpRow: { flexDirection: 'row', justifyContent: 'center' },
  signUpText: { fontSize: 14, color: '#777' },
  signUpLink: {
    fontSize: 14,
    color: '#000',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
