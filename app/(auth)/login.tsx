import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  KeyboardAvoidingView, Platform, ScrollView, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/auth';
import { isSupabaseConfigured } from '../../lib/supabase';
import { useState } from 'react';

const ROLE_LABELS: Record<string, string> = {
  student: 'Student',
  professional: 'Beauty Professional',
  admin: 'Staff / Admin',
};

export default function LoginScreen() {
  const router = useRouter();
  const { signIn, signUp, selectedRole } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);

    if (!email && isSupabaseConfigured) {
      setError('Please enter your email address.');
      return;
    }
    if (!password && isSupabaseConfigured) {
      setError('Please enter your password.');
      return;
    }
    if (mode === 'signup' && !fullName && isSupabaseConfigured) {
      setError('Please enter your full name.');
      return;
    }

    setLoading(true);
    try {
      const result = mode === 'signin'
        ? await signIn(email, password)
        : await signUp(email, password, fullName);

      if (result.error) {
        setError(result.error);
      } else {
        if (mode === 'signup' && isSupabaseConfigured) {
          Alert.alert(
            'Check your email',
            'We sent you a confirmation link. Click it to activate your account.',
            [{ text: 'OK' }]
          );
        } else {
          router.replace('/(tabs)/');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={s.header}>
            {selectedRole && (
              <View style={s.badge}>
                <Text style={s.badgeText}>{ROLE_LABELS[selectedRole]}</Text>
              </View>
            )}
            <Text style={s.title}>{mode === 'signin' ? 'Sign In' : 'Create Account'}</Text>
            <Text style={s.subtitle}>
              {mode === 'signin' ? 'Welcome back to CBA' : 'Join the Celeste Beautypreneur Suite'}
            </Text>
          </View>

          <View style={s.form}>
            {mode === 'signup' && (
              <View style={s.field}>
                <Text style={s.label}>Full Name</Text>
                <TextInput
                  style={s.input}
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Your full name"
                  placeholderTextColor="#bbb"
                  autoCapitalize="words"
                />
              </View>
            )}

            <View style={s.field}>
              <Text style={s.label}>Email Address</Text>
              <TextInput
                style={s.input}
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor="#bbb"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={s.field}>
              <Text style={s.label}>Password</Text>
              <View>
                <TextInput
                  style={[s.input, { paddingRight: 48 }]}
                  value={password}
                  onChangeText={setPassword}
                  placeholder={mode === 'signup' ? 'At least 8 characters' : '••••••••'}
                  placeholderTextColor="#bbb"
                  secureTextEntry={!showPw}
                />
                <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPw(!showPw)}>
                  <Ionicons name={showPw ? 'eye-off-outline' : 'eye-outline'} size={20} color="#999" />
                </TouchableOpacity>
              </View>
            </View>

            {mode === 'signin' && (
              <TouchableOpacity style={s.forgotRow}>
                <Text style={s.forgotText}>Forgot password?</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Error message */}
          {error && (
            <View style={s.errorBox}>
              <Ionicons name="alert-circle-outline" size={16} color="#000" />
              <Text style={s.errorText}>{error}</Text>
            </View>
          )}

          {/* Demo mode note */}
          {!isSupabaseConfigured && (
            <View style={s.demoNote}>
              <Ionicons name="flash-outline" size={15} color="#666" />
              <Text style={s.demoText}>
                Demo mode — tap Sign In to explore without credentials
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={[s.submitBtn, loading && s.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Text style={s.submitBtnText}>
              {loading ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.toggleRow} onPress={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(null); }}>
            <Text style={s.toggleText}>
              {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            </Text>
            <Text style={s.toggleLink}>
              {mode === 'signin' ? 'Create one' : 'Sign In'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  backBtn: { padding: 20, paddingBottom: 0 },
  content: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40 },
  header: { marginBottom: 28 },
  badge: {
    alignSelf: 'flex-start', backgroundColor: '#F2F2F2',
    paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, marginBottom: 14,
  },
  badgeText: { fontSize: 13, fontWeight: '600', color: '#333' },
  title: { fontSize: 30, fontWeight: '800', color: '#000', marginBottom: 6 },
  subtitle: { fontSize: 15, color: '#777' },
  form: { gap: 20, marginBottom: 20 },
  field: { gap: 8 },
  label: { fontSize: 14, fontWeight: '600', color: '#000' },
  input: {
    borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#000',
  },
  eyeBtn: { position: 'absolute', right: 14, top: 14 },
  forgotRow: { alignItems: 'flex-end' },
  forgotText: { fontSize: 14, fontWeight: '600', color: '#000', textDecorationLine: 'underline' },
  errorBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#F7F7F7', borderWidth: 1, borderColor: '#E0E0E0',
    padding: 12, borderRadius: 10, marginBottom: 16,
  },
  errorText: { fontSize: 13, color: '#000', flex: 1, lineHeight: 18 },
  demoNote: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#F7F7F7', padding: 12, borderRadius: 10, marginBottom: 20,
  },
  demoText: { fontSize: 13, color: '#666', flex: 1, lineHeight: 18 },
  submitBtn: {
    backgroundColor: '#000', paddingVertical: 18, borderRadius: 14,
    alignItems: 'center', marginBottom: 20,
  },
  submitBtnDisabled: { backgroundColor: '#aaa' },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  toggleRow: { flexDirection: 'row', justifyContent: 'center' },
  toggleText: { fontSize: 14, color: '#777' },
  toggleLink: { fontSize: 14, color: '#000', fontWeight: '700', textDecorationLine: 'underline' },
});
