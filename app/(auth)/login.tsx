import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/auth";
import { isSupabaseConfigured } from "../../lib/supabase";
import { useState, useEffect } from "react";

type UserRole = "student" | "professional" | "staff" | "admin";

const ROLE_INFO: Record<UserRole, { emoji: string; label: string; desc: string }> = {
  student: { emoji: "🎓", label: "High School Student", desc: "I'm enrolled at CBA Charter Academy" },
  professional: { emoji: "💄", label: "Beauty Professional", desc: "I'm a licensed professional or business owner" },
  staff: { emoji: "📋", label: "Staff / Instructor", desc: "I work or teach at Celeste Beauty Academy" },
  admin: { emoji: "🏛", label: "Board / Admin", desc: "I'm part of CBA leadership" },
};

export default function LoginScreen() {
  const router = useRouter();
  const { signIn, signUp, user } = useAuth();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("student");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && !loading) {
      router.replace(user.onboarding_complete ? "/(tabs)/" : "/onboarding");
    }
  }, [user, loading]);

  const handleSignIn = async () => {
    setError(null);
    if (!email.trim()) { setError("Please enter your email address."); return; }
    if (!password) { setError("Please enter your password."); return; }
    setLoading(true);
    const result = await signIn(email, password);
    if (result.error) { setError(result.error); setLoading(false); }
  };

  const handleSignUp = async () => {
    setError(null);
    if (!email.trim()) { setError("Please enter your email address."); return; }
    if (!password || password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (!fullName.trim()) { setError("Please enter your full name."); return; }
    setLoading(true);
    const result = await signUp(email, password, fullName, selectedRole);
    if (result.error) { setError(result.error); setLoading(false); }
    else if (isSupabaseConfigured) {
      Alert.alert("Account Created", "Check your email to confirm your account, then sign in.", [{ text: "OK", onPress: () => { setLoading(false); setMode("signin"); } }]);
    }
  };

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={s.header}>
            <Text style={s.title}>{mode === "signin" ? "Sign In" : "Create Account"}</Text>
            <Text style={s.subtitle}>{mode === "signin" ? "Welcome back to CBA" : "Join the Celeste Beautypreneur Suite"}</Text>
          </View>

          <View style={s.field}>
            <Text style={s.label}>Email Address</Text>
            <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="your@email.com" placeholderTextColor="#bbb" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} editable={!loading} />
          </View>

          <View style={s.field}>
            <Text style={s.label}>Password</Text>
            <View>
              <TextInput style={[s.input, { paddingRight: 48 }]} value={password} onChangeText={setPassword} placeholder={mode === "signup" ? "At least 8 characters" : "••••••••"} placeholderTextColor="#bbb" secureTextEntry={!showPw} editable={!loading} />
              <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPw(!showPw)}>
                <Ionicons name={showPw ? "eye-off-outline" : "eye-outline"} size={20} color="#999" />
              </TouchableOpacity>
            </View>
          </View>

          {mode === "signup" && (
            <>
              <View style={s.field}>
                <Text style={s.label}>Full Name</Text>
                <TextInput style={s.input} value={fullName} onChangeText={setFullName} placeholder="Your full name" placeholderTextColor="#bbb" autoCapitalize="words" editable={!loading} />
              </View>

              <View style={s.field}>
                <Text style={s.label}>Your Role</Text>
                <View style={s.roleGrid}>
                  {(Object.keys(ROLE_INFO) as UserRole[]).map(role => {
                    const info = ROLE_INFO[role];
                    const active = selectedRole === role;
                    return (
                      <TouchableOpacity key={role} style={[s.roleCard, active && s.roleCardActive]} onPress={() => setSelectedRole(role)} disabled={loading} activeOpacity={0.8}>
                        <Text style={s.roleEmoji}>{info.emoji}</Text>
                        <Text style={[s.roleLabel, active && s.roleLabelActive]}>{info.label}</Text>
                        <Text style={[s.roleDesc, active && s.roleDescActive]}>{info.desc}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </>
          )}

          {error && (
            <View style={s.errorBox}>
              <Ionicons name="alert-circle-outline" size={16} color="#000" />
              <Text style={s.errorText}>{error}</Text>
            </View>
          )}

          <TouchableOpacity style={[s.submitBtn, loading && s.submitBtnDisabled]} onPress={mode === "signin" ? handleSignIn : handleSignUp} disabled={loading} activeOpacity={0.85}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.submitBtnText}>{mode === "signin" ? "Sign In" : "Continue"}</Text>}
          </TouchableOpacity>

          <TouchableOpacity style={s.toggleRow} onPress={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(null); }} disabled={loading}>
            <Text style={s.toggleText}>{mode === "signin" ? "Don't have an account? " : "Already have an account? "}</Text>
            <Text style={s.toggleLink}>{mode === "signin" ? "Create one" : "Sign In"}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  backBtn: { padding: 20, paddingBottom: 0 },
  content: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40 },
  header: { marginBottom: 28 },
  title: { fontSize: 30, fontWeight: "800", color: "#000", marginBottom: 6 },
  subtitle: { fontSize: 15, color: "#777" },
  field: { gap: 8, marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "600", color: "#000" },
  input: { borderWidth: 1.5, borderColor: "#E0E0E0", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: "#000" },
  eyeBtn: { position: "absolute", right: 14, top: 14 },
  roleGrid: { gap: 12 },
  roleCard: { backgroundColor: "#F7F7F7", borderWidth: 1.5, borderColor: "#E5E5E5", borderRadius: 14, padding: 16, gap: 8, alignItems: "center" },
  roleCardActive: { backgroundColor: "#000", borderColor: "#000" },
  roleEmoji: { fontSize: 32 },
  roleLabel: { fontSize: 14, fontWeight: "700", color: "#000", textAlign: "center" },
  roleLabelActive: { color: "#fff" },
  roleDesc: { fontSize: 12, color: "#777", textAlign: "center", lineHeight: 16 },
  roleDescActive: { color: "#ddd" },
  errorBox: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#F7F7F7", borderWidth: 1, borderColor: "#E0E0E0", padding: 12, borderRadius: 10, marginBottom: 16 },
  errorText: { fontSize: 13, color: "#000", flex: 1, lineHeight: 18 },
  submitBtn: { backgroundColor: "#000", paddingVertical: 18, borderRadius: 14, alignItems: "center", justifyContent: "center", marginBottom: 20 },
  submitBtnDisabled: { backgroundColor: "#aaa" },
  submitBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  toggleRow: { flexDirection: "row", justifyContent: "center" },
  toggleText: { fontSize: 14, color: "#777" },
  toggleLink: { fontSize: 14, color: "#000", fontWeight: "700", textDecorationLine: "underline" },
});
