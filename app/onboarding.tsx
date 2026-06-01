import { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Platform, KeyboardAvoidingView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useAuth } from "../context/auth";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

const GRADE_OPTIONS = ["9th Grade", "10th Grade", "11th Grade", "12th Grade"];
const PROFESSIONAL_TYPES = ["Licensed Cosmetologist", "Esthetician", "Nail Technician", "Salon / Studio Owner", "Beauty Brand Founder", "Beauty Educator", "Other"];
const LICENSING_STATUS = ["Yes", "No", "In Progress"];
const STAFF_ROLES = ["Lead Instructor", "Assistant Instructor", "Program Coordinator", "Administrative Support", "Other"];
const EXPERIENCE_LEVELS = ["0-2 years", "3-5 years", "6-10 years", "10+ years"];

const BUSINESS_GOALS = [
  { icon: "people-outline" as IconName, label: "Build and grow my clientele" },
  { icon: "rocket-outline" as IconName, label: "Launch or grow my brand" },
  { icon: "trending-up-outline" as IconName, label: "Increase my revenue" },
  { icon: "school-outline" as IconName, label: "Learn business and financial skills" },
  { icon: "heart-outline" as IconName, label: "Find mentorship and community" },
];

const NOTIFICATION_CATEGORIES = {
  student: ["Class reminders", "Assignment due dates", "New lessons", "Mentor messages"],
  professional: ["New courses", "Community activity", "Mentor responses", "Events"],
  staff: ["Student submissions", "Class reminders", "Admin announcements"],
  admin: ["Account approvals", "System alerts", "Reports ready"],
};

export default function OnboardingScreen() {
  const router = useRouter();
  const { user, updateProfile } = useAuth();

  if (!user) return null;

  const role = user.role;
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  // Universal profile setup
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState(user.display_name || "");
  const [bio, setBio] = useState(user.bio || "");
  const [location, setLocation] = useState(user.location || "");

  // Role-specific
  const [grade, setGrade] = useState("");
  const [studentId, setStudentId] = useState("");
  const [profTypes, setProfTypes] = useState<string[]>([]);
  const [licensed, setLicensed] = useState("");
  const [businessGoal, setBusinessGoal] = useState("");
  const [milestone, setMilestone] = useState("");
  const [staffRole, setStaffRole] = useState("");
  const [credentials, setCredentials] = useState("");
  const [experience, setExperience] = useState("");
  const [programs, setPrograms] = useState<string[]>([]);
  const [boardTitle, setBoardTitle] = useState("");
  const [boardOrg, setBoardOrg] = useState("");
  const [notifications, setNotifications] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const cats = NOTIFICATION_CATEGORIES[role] || [];
    const defaultNotifs: Record<string, boolean> = {};
    cats.forEach(cat => { defaultNotifs[cat] = true; });
    setNotifications(defaultNotifs);
  }, []);

  // Calculate total steps for progress
  const getStepCount = () => {
    switch (role) {
      case "student": return 6; // universal(1) + enrollment + track + state board + notifications
      case "professional": return 7; // universal(1) + prof type + licensing + business goal + milestone + notifications
      case "staff": return 6; // universal(1) + staff role + credentials + programs + notifications
      case "admin": return 3; // universal(1) + title + verification
      default: return 1;
    }
  };

  const totalSteps = getStepCount();

  const finish = async () => {
    setSaving(true);
    if (isSupabaseConfigured && !user.id.startsWith("demo")) {
      await updateProfile({
        display_name: displayName,
        bio,
        location,
        onboarding_complete: true,
        exam_date: user.role === "student" && user.exam_date ? user.exam_date : user.exam_date,
      });
    }
    setSaving(false);
    router.replace(role === "student" ? "/(tabs)/learn" : role === "professional" ? "/(tabs)/build" : role === "staff" ? "/(tabs)/" : "/(tabs)/");
  };

  const goNext = () => setStep(step + 1);
  const goBack = () => setStep(step - 1);

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        {/* Progress bar */}
        <View style={s.progressRow}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <View key={i} style={[s.progressDot, i <= step && s.progressDotActive]} />
          ))}
        </View>

        <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {/* Step 0: Universal profile setup */}
          {step === 0 && (
            <View>
              <Text style={s.stepLabel}>Step 1 of {totalSteps}</Text>
              <Text style={s.title}>Let's get to know you</Text>
              
              <View style={s.field}>
                <Text style={s.label}>Display Name *</Text>
                <TextInput style={s.input} value={displayName} onChangeText={setDisplayName} placeholder="What should we call you?" placeholderTextColor="#bbb" />
              </View>

              <View style={s.field}>
                <Text style={s.label}>Location *</Text>
                <TextInput style={s.input} value={location} onChangeText={setLocation} placeholder="City, State" placeholderTextColor="#bbb" />
              </View>

              <View style={s.field}>
                <Text style={s.label}>Short Bio</Text>
                <TextInput style={[s.input, { minHeight: 80 }]} value={bio} onChangeText={setBio} placeholder="Tell us a bit about yourself..." placeholderTextColor="#bbb" multiline numberOfLines={3} />
              </View>
            </View>
          )}

          {/* Role-specific: Student */}
          {role === "student" && step === 1 && (
            <View>
              <Text style={s.stepLabel}>Step 2 of {totalSteps}</Text>
              <Text style={s.title}>Enrollment Information</Text>
              <Text style={s.subtitle}>Your enrollment will be verified by CBA staff before full access is granted.</Text>

              <View style={s.field}>
                <Text style={s.label}>Grade Level *</Text>
                <View style={s.dropdown}>
                  {GRADE_OPTIONS.map(g => (
                    <TouchableOpacity key={g} style={[s.dropdownItem, grade === g && s.dropdownItemActive]} onPress={() => setGrade(g)}>
                      <Text style={[s.dropdownText, grade === g && s.dropdownTextActive]}>{g}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={s.field}>
                <Text style={s.label}>Student ID Number</Text>
                <TextInput style={s.input} value={studentId} onChangeText={setStudentId} placeholder="Enter your student ID" placeholderTextColor="#bbb" />
              </View>
            </View>
          )}

          {role === "student" && step === 2 && (
            <View>
              <Text style={s.stepLabel}>Step 3 of {totalSteps}</Text>
              <Text style={s.title}>State Board Goal</Text>

              <View style={s.field}>
                <Text style={s.label}>Do you have a state board exam date set?</Text>
                <View style={s.buttonGroup}>
                  <TouchableOpacity style={[s.choice, user.exam_date && s.choiceActive]} onPress={() => {}}>
                    <Text style={[s.choiceText, user.exam_date && s.choiceTextActive]}>Yes - {user.exam_date}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[s.choice, !user.exam_date && s.choiceActive]} onPress={() => {}}>
                    <Text style={[s.choiceText, !user.exam_date && s.choiceTextActive]}>Not yet</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}

          {role === "student" && step === 3 && (
            <View>
              <Text style={s.stepLabel}>Step 4 of {totalSteps}</Text>
              <Text style={s.title}>Notifications</Text>
              <Text style={s.subtitle}>We'll keep you updated on what matters most</Text>

              <View style={s.notificationList}>
                {NOTIFICATION_CATEGORIES.student.map(cat => (
                  <TouchableOpacity key={cat} style={s.notificationItem} onPress={() => setNotifications({ ...notifications, [cat]: !notifications[cat] })}>
                    <Ionicons name={notifications[cat] ? "checkbox-outline" : "square-outline"} size={20} color="#000" />
                    <Text style={s.notificationLabel}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Role-specific: Professional */}
          {role === "professional" && step === 1 && (
            <View>
              <Text style={s.stepLabel}>Step 2 of {totalSteps}</Text>
              <Text style={s.title}>Professional Type</Text>
              <Text style={s.subtitle}>Select all that apply</Text>

              <View style={s.checkboxList}>
                {PROFESSIONAL_TYPES.map(type => (
                  <TouchableOpacity key={type} style={s.checkboxItem} onPress={() => { profTypes.includes(type) ? setProfTypes(profTypes.filter(t => t !== type)) : setProfTypes([...profTypes, type]); }}>
                    <Ionicons name={profTypes.includes(type) ? "checkbox" : "square-outline"} size={20} color="#000" />
                    <Text style={s.checkboxLabel}>{type}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {role === "professional" && step === 2 && (
            <View>
              <Text style={s.stepLabel}>Step 3 of {totalSteps}</Text>
              <Text style={s.title}>Licensing Status</Text>

              <View style={s.buttonGroup}>
                {LICENSING_STATUS.map(status => (
                  <TouchableOpacity key={status} style={[s.choice, licensed === status && s.choiceActive]} onPress={() => setLicensed(status)}>
                    <Text style={[s.choiceText, licensed === status && s.choiceTextActive]}>{status}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {role === "professional" && step === 3 && (
            <View>
              <Text style={s.stepLabel}>Step 4 of {totalSteps}</Text>
              <Text style={s.title}>Primary Business Goal</Text>

              <View style={s.goalList}>
                {BUSINESS_GOALS.map(goal => (
                  <TouchableOpacity key={goal.label} style={[s.goalCard, businessGoal === goal.label && s.goalCardActive]} onPress={() => setBusinessGoal(goal.label)}>
                    <Ionicons name={goal.icon} size={22} color={businessGoal === goal.label ? "#fff" : "#000"} />
                    <Text style={[s.goalCardText, businessGoal === goal.label && s.goalCardTextActive]}>{goal.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {role === "professional" && step === 4 && (
            <View>
              <Text style={s.stepLabel}>Step 5 of {totalSteps}</Text>
              <Text style={s.title}>First Business Milestone</Text>
              <Text style={s.subtitle}>Set your first goal to track progress</Text>

              <View style={s.field}>
                <TextInput style={[s.input, { minHeight: 80 }]} value={milestone} onChangeText={setMilestone} placeholder="e.g., Book 10 new clients this month&#10;Launch my website&#10;Hit $5K in revenue" placeholderTextColor="#bbb" multiline numberOfLines={3} />
              </View>
            </View>
          )}

          {role === "professional" && step === 5 && (
            <View>
              <Text style={s.stepLabel}>Step 6 of {totalSteps}</Text>
              <Text style={s.title}>Notifications</Text>
              <View style={s.notificationList}>
                {NOTIFICATION_CATEGORIES.professional.map(cat => (
                  <TouchableOpacity key={cat} style={s.notificationItem} onPress={() => setNotifications({ ...notifications, [cat]: !notifications[cat] })}>
                    <Ionicons name={notifications[cat] ? "checkbox-outline" : "square-outline"} size={20} color="#000" />
                    <Text style={s.notificationLabel}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Role-specific: Staff */}
          {role === "staff" && step === 1 && (
            <View>
              <Text style={s.stepLabel}>Step 2 of {totalSteps}</Text>
              <Text style={s.title}>Staff Role</Text>

              <View style={s.dropdown}>
                {STAFF_ROLES.map(r => (
                  <TouchableOpacity key={r} style={[s.dropdownItem, staffRole === r && s.dropdownItemActive]} onPress={() => setStaffRole(r)}>
                    <Text style={[s.dropdownText, staffRole === r && s.dropdownTextActive]}>{r}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {(role === "staff" && ["Lead Instructor", "Assistant Instructor"].includes(staffRole)) && step === 2 && (
            <View>
              <Text style={s.stepLabel}>Step 3 of {totalSteps}</Text>
              <Text style={s.title}>Credentials</Text>

              <View style={s.field}>
                <Text style={s.label}>Years of Experience</Text>
                <View style={s.dropdown}>
                  {EXPERIENCE_LEVELS.map(level => (
                    <TouchableOpacity key={level} style={[s.dropdownItem, experience === level && s.dropdownItemActive]} onPress={() => setExperience(level)}>
                      <Text style={[s.dropdownText, experience === level && s.dropdownTextActive]}>{level}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          )}

          {role === "staff" && (["Lead Instructor", "Assistant Instructor"].includes(staffRole) ? step === 3 : step === 2) && (
            <View>
              <Text style={s.stepLabel}>Step {["Lead Instructor", "Assistant Instructor"].includes(staffRole) ? 4 : 3} of {totalSteps}</Text>
              <Text style={s.title}>Program Assignment</Text>
              <Text style={s.subtitle}>Your assignments can be updated by an administrator at any time.</Text>
            </View>
          )}

          {role === "staff" && (["Lead Instructor", "Assistant Instructor"].includes(staffRole) ? step === 4 : step === 3) && (
            <View>
              <Text style={s.stepLabel}>Step {["Lead Instructor", "Assistant Instructor"].includes(staffRole) ? 5 : 4} of {totalSteps}</Text>
              <Text style={s.title}>Notifications</Text>
              <View style={s.notificationList}>
                {NOTIFICATION_CATEGORIES.staff.map(cat => (
                  <TouchableOpacity key={cat} style={s.notificationItem} onPress={() => setNotifications({ ...notifications, [cat]: !notifications[cat] })}>
                    <Ionicons name={notifications[cat] ? "checkbox-outline" : "square-outline"} size={20} color="#000" />
                    <Text style={s.notificationLabel}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Admin: Verification */}
          {role === "admin" && step === 1 && (
            <View>
              <Text style={s.stepLabel}>Step 2 of {totalSteps}</Text>
              <Text style={s.title}>Administrator Information</Text>

              <View style={s.field}>
                <Text style={s.label}>Official Title *</Text>
                <TextInput style={s.input} value={boardTitle} onChangeText={setBoardTitle} placeholder="e.g., Executive Director, Board Chair" placeholderTextColor="#bbb" />
              </View>

              <View style={s.field}>
                <Text style={s.label}>Organization Affiliation *</Text>
                <TextInput style={s.input} value={boardOrg} onChangeText={setBoardOrg} placeholder="Organization name" placeholderTextColor="#bbb" />
              </View>
            </View>
          )}

          {role === "admin" && step === 2 && (
            <View>
              <Text style={s.stepLabel}>Step 3 of {totalSteps}</Text>
              <View style={s.verificationCard}>
                <Ionicons name="time-outline" size={48} color="#000" />
                <Text style={s.verificationTitle}>Access Pending Verification</Text>
                <Text style={s.verificationBody}>Your administrator access is being reviewed. An existing admin will approve your account shortly. You'll receive a notification once you're approved.</Text>
                <Text style={s.verificationTime}>Usually within 1 business day</Text>
                <Text style={s.verificationContact}>Questions? contact@cba.edu</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Footer: Navigation */}
        <View style={s.footer}>
          {step > 0 && (
            <TouchableOpacity style={s.backButton} onPress={goBack} disabled={saving}>
              <Text style={s.backButtonText}>Back</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[s.nextButton, saving && s.nextButtonDisabled]}
            onPress={step === totalSteps - 1 ? finish : goNext}
            disabled={saving || (step === 0 && !displayName.trim()) || (step === 0 && !location.trim())}
            activeOpacity={0.85}
          >
            {saving ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={s.nextButtonText}>
                {step === totalSteps - 1 ? "Get Started" : "Continue"}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  progressRow: { flexDirection: "row", gap: 4, paddingHorizontal: 24, paddingVertical: 12 },
  progressDot: { flex: 1, height: 4, backgroundColor: "#E5E5E5", borderRadius: 2 },
  progressDotActive: { backgroundColor: "#000" },
  content: { paddingHorizontal: 24, paddingVertical: 20, paddingBottom: 100 },
  stepLabel: { fontSize: 12, color: "#888", fontWeight: "600", marginBottom: 8 },
  title: { fontSize: 28, fontWeight: "800", color: "#000", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#777", marginBottom: 24, lineHeight: 20 },
  field: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "600", color: "#000", marginBottom: 8 },
  input: { borderWidth: 1.5, borderColor: "#E0E0E0", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: "#000" },
  dropdown: { gap: 8 },
  dropdownItem: { backgroundColor: "#F7F7F7", borderWidth: 1, borderColor: "#E5E5E5", borderRadius: 10, paddingVertical: 12, paddingHorizontal: 14, alignItems: "center" },
  dropdownItemActive: { backgroundColor: "#000", borderColor: "#000" },
  dropdownText: { fontSize: 14, fontWeight: "600", color: "#000" },
  dropdownTextActive: { color: "#fff" },
  buttonGroup: { gap: 10 },
  choice: { backgroundColor: "#F7F7F7", borderWidth: 1.5, borderColor: "#E5E5E5", borderRadius: 12, paddingVertical: 16, alignItems: "center" },
  choiceActive: { backgroundColor: "#000", borderColor: "#000" },
  choiceText: { fontSize: 15, fontWeight: "600", color: "#000" },
  choiceTextActive: { color: "#fff" },
  checkboxList: { gap: 12 },
  checkboxItem: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12 },
  checkboxLabel: { fontSize: 14, color: "#000", fontWeight: "500" },
  goalList: { gap: 10 },
  goalCard: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "#F7F7F7", borderWidth: 1.5, borderColor: "#E5E5E5", borderRadius: 12, padding: 14 },
  goalCardActive: { backgroundColor: "#000", borderColor: "#000" },
  goalCardText: { flex: 1, fontSize: 14, fontWeight: "600", color: "#000" },
  goalCardTextActive: { color: "#fff" },
  notificationList: { gap: 12 },
  notificationItem: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#F0F0F0" },
  notificationLabel: { fontSize: 14, color: "#000", fontWeight: "500" },
  verificationCard: { backgroundColor: "#F7F7F7", borderRadius: 16, padding: 24, alignItems: "center", marginVertical: 40 },
  verificationTitle: { fontSize: 20, fontWeight: "700", color: "#000", marginVertical: 16 },
  verificationBody: { fontSize: 14, color: "#666", textAlign: "center", lineHeight: 20, marginBottom: 20 },
  verificationTime: { fontSize: 13, color: "#999", fontWeight: "600", marginBottom: 24 },
  verificationContact: { fontSize: 13, color: "#000", fontWeight: "600" },
  footer: { flexDirection: "row", gap: 12, paddingHorizontal: 24, paddingVertical: 16, paddingBottom: 28, borderTopWidth: 1, borderTopColor: "#F0F0F0" },
  backButton: { flex: 1, backgroundColor: "#F7F7F7", paddingVertical: 16, borderRadius: 12, alignItems: "center" },
  backButtonText: { fontSize: 15, fontWeight: "700", color: "#000" },
  nextButton: { flex: 1, backgroundColor: "#000", paddingVertical: 16, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  nextButtonDisabled: { backgroundColor: "#aaa" },
  nextButtonText: { fontSize: 15, fontWeight: "700", color: "#fff" },
});
