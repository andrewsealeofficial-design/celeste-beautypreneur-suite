import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

const DAYS_TO_EXAM = 87;

const READINESS_TOPICS = [
  { name: 'Nail Care & Manicuring', pct: 85 },
  { name: 'Sanitation & Safety', pct: 78 },
  { name: 'Hair Color Theory', pct: 72 },
  { name: 'Skin Care & Facials', pct: 60 },
  { name: 'Chemical Services', pct: 45 },
];

const COURSES = [
  { id: '1', title: 'State Board Cosmetology Prep', lessons: 24, progress: 65, category: 'State Board' },
  { id: '2', title: 'Entrepreneurship 101', lessons: 16, progress: 30, category: 'Business' },
  { id: '3', title: 'Branding & Marketing Basics', lessons: 12, progress: 10, category: 'Marketing' },
  { id: '4', title: 'Pricing & Financial Planning', lessons: 10, progress: 0, category: 'Business' },
  { id: '5', title: 'Client Experience & CRM', lessons: 8, progress: 0, category: 'Business' },
];

const ATTENDANCE = [
  { date: 'May 28', class: 'Hair Color Theory Lab', status: 'Present' },
  { date: 'May 26', class: 'Chemical Processing Lecture', status: 'Present' },
  { date: 'May 21', class: 'State Board Mock Exam', status: 'Present' },
  { date: 'May 19', class: 'Sanitation Practicum', status: 'Absent' },
];

const CATEGORIES = ['All', 'State Board', 'Business', 'Marketing'];

export default function LearnScreen() {
  const [activeTab, setActiveTab] = useState<'courses' | 'readiness' | 'attendance'>('courses');
  const [activeCat, setActiveCat] = useState('All');

  const filtered = activeCat === 'All' ? COURSES : COURSES.filter(c => c.category === activeCat);
  const overallReadiness = Math.round(READINESS_TOPICS.reduce((a, t) => a + t.pct, 0) / READINESS_TOPICS.length);

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.title}>Learning Hub</Text>
        <TouchableOpacity style={s.searchBtn}>
          <Ionicons name="search-outline" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>

        {/* Countdown Banner */}
        <View style={s.countdown}>
          <View style={s.countdownLeft}>
            <Text style={s.countdownNum}>{DAYS_TO_EXAM}</Text>
            <Text style={s.countdownUnit}>days</Text>
          </View>
          <View style={s.countdownRight}>
            <Text style={s.countdownTitle}>Until Your{'\n'}State Board Exam</Text>
            <View style={s.countdownTrack}>
              <View style={[s.countdownFill, { width: '24%' }]} />
            </View>
            <Text style={s.countdownSub}>24% of prep time used</Text>
          </View>
        </View>

        {/* Lesson of the Day */}
        <TouchableOpacity style={s.lessonCard} activeOpacity={0.85}>
          <View style={s.lessonBadge}><Text style={s.lessonBadgeText}>LESSON OF THE DAY</Text></View>
          <Text style={s.lessonTitle}>Hair Porosity & Chemical Processing</Text>
          <Text style={s.lessonMeta}>4 min · State Board Prep</Text>
          <View style={s.lessonFooter}>
            <View style={s.lessonBtn}>
              <Text style={s.lessonBtnText}>Start</Text>
              <Ionicons name="arrow-forward" size={14} color="#000" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Section Tabs */}
        <View style={s.tabs}>
          {(['courses', 'readiness', 'attendance'] as const).map(tab => (
            <TouchableOpacity
              key={tab}
              style={[s.tab, activeTab === tab && s.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[s.tabText, activeTab === tab && s.tabTextActive]}>
                {tab === 'courses' ? 'Courses' : tab === 'readiness' ? 'Readiness' : 'Attendance'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.catRow}>
              {CATEGORIES.map(cat => (
                <TouchableOpacity
                  key={cat}
                  style={[s.catChip, activeCat === cat && s.catChipActive]}
                  onPress={() => setActiveCat(cat)}
                >
                  <Text style={[s.catText, activeCat === cat && s.catTextActive]}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {filtered.map(course => (
              <TouchableOpacity key={course.id} style={s.courseCard} activeOpacity={0.8}>
                <View style={s.courseIcon}>
                  <Ionicons name="book-outline" size={20} color="#000" />
                </View>
                <View style={s.courseBody}>
                  <Text style={s.courseTitle}>{course.title}</Text>
                  <Text style={s.courseMeta}>{course.lessons} lessons · {course.category}</Text>
                  {course.progress > 0 ? (
                    <View style={s.progressRow}>
                      <View style={s.progressTrack}>
                        <View style={[s.progressFill, { width: `${course.progress}%` as any }]} />
                      </View>
                      <Text style={s.progressPct}>{course.progress}%</Text>
                    </View>
                  ) : (
                    <Text style={s.notStarted}>Not started</Text>
                  )}
                </View>
                <Ionicons name="chevron-forward" size={16} color="#ccc" />
              </TouchableOpacity>
            ))}
          </>
        )}

        {/* Readiness Tab */}
        {activeTab === 'readiness' && (
          <View style={{ paddingTop: 8 }}>
            <View style={s.overallCard}>
              <Text style={s.overallLabel}>Overall Exam Readiness</Text>
              <Text style={s.overallScore}>{overallReadiness}%</Text>
              <View style={s.overallTrack}>
                <View style={[s.overallFill, { width: `${overallReadiness}%` as any }]} />
              </View>
              <Text style={s.overallSub}>
                {overallReadiness < 70
                  ? 'Focus on Chemical Services — your lowest area.'
                  : 'Strong progress! Keep reviewing Chemical Services.'}
              </Text>
            </View>
            {READINESS_TOPICS.map(topic => (
              <View key={topic.name} style={s.topicRow}>
                <View style={s.topicLeft}>
                  <Text style={s.topicName}>{topic.name}</Text>
                  <View style={s.topicTrack}>
                    <View style={[s.topicFill, { width: `${topic.pct}%` as any }, topic.pct < 60 && s.topicFillWeak]} />
                  </View>
                </View>
                <Text style={[s.topicPct, topic.pct < 60 && s.topicPctWeak]}>{topic.pct}%</Text>
              </View>
            ))}
          </View>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <View style={{ paddingTop: 8 }}>
            <View style={s.attendSummary}>
              <View style={s.attendStat}>
                <Text style={s.attendStatNum}>12</Text>
                <Text style={s.attendStatLabel}>Classes{'\n'}Attended</Text>
              </View>
              <View style={s.attendDivider} />
              <View style={s.attendStat}>
                <Text style={s.attendStatNum}>1</Text>
                <Text style={s.attendStatLabel}>Absences</Text>
              </View>
              <View style={s.attendDivider} />
              <View style={s.attendStat}>
                <Text style={s.attendStatNum}>92%</Text>
                <Text style={s.attendStatLabel}>Attendance{'\n'}Rate</Text>
              </View>
            </View>
            {ATTENDANCE.map((item, i) => (
              <View key={i} style={s.attendRow}>
                <View style={[s.attendStatus, item.status === 'Absent' && s.attendStatusAbsent]}>
                  <Ionicons
                    name={item.status === 'Present' ? 'checkmark' : 'close'}
                    size={14}
                    color={item.status === 'Present' ? '#000' : '#fff'}
                  />
                </View>
                <View style={s.attendBody}>
                  <Text style={s.attendClass}>{item.class}</Text>
                  <Text style={s.attendDate}>{item.date}</Text>
                </View>
                <Text style={[s.attendLabel, item.status === 'Absent' && s.attendLabelAbsent]}>
                  {item.status}
                </Text>
              </View>
            ))}
          </View>
        )}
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
  searchBtn: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: '#F5F5F5',
    alignItems: 'center', justifyContent: 'center',
  },
  scroll: { flex: 1, paddingHorizontal: 24 },

  countdown: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#000', borderRadius: 18, padding: 20,
    marginTop: 20, marginBottom: 16, gap: 16,
  },
  countdownLeft: { alignItems: 'center', minWidth: 64 },
  countdownNum: { fontSize: 48, fontWeight: '900', color: '#fff', lineHeight: 52 },
  countdownUnit: { fontSize: 12, color: '#888', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  countdownRight: { flex: 1 },
  countdownTitle: { fontSize: 16, fontWeight: '700', color: '#fff', lineHeight: 22, marginBottom: 10 },
  countdownTrack: { height: 4, backgroundColor: '#333', borderRadius: 2, marginBottom: 6 },
  countdownFill: { height: 4, backgroundColor: '#fff', borderRadius: 2 },
  countdownSub: { fontSize: 12, color: '#888' },

  lessonCard: { backgroundColor: '#F7F7F7', borderRadius: 16, padding: 18, marginBottom: 20 },
  lessonBadge: {
    alignSelf: 'flex-start', backgroundColor: '#000',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 10,
  },
  lessonBadgeText: { fontSize: 10, color: '#fff', fontWeight: '700', letterSpacing: 1 },
  lessonTitle: { fontSize: 17, fontWeight: '800', color: '#000', marginBottom: 6, lineHeight: 22 },
  lessonMeta: { fontSize: 13, color: '#888', marginBottom: 14 },
  lessonFooter: { alignItems: 'flex-end' },
  lessonBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#000', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10,
  },
  lessonBtnText: { fontSize: 13, fontWeight: '700', color: '#fff' },

  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
    marginBottom: 4,
  },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: '#000' },
  tabText: { fontSize: 13, fontWeight: '600', color: '#888' },
  tabTextActive: { color: '#000' },

  catRow: { paddingVertical: 14, gap: 8 },
  catChip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    backgroundColor: '#F2F2F2', borderWidth: 1, borderColor: '#E5E5E5',
  },
  catChipActive: { backgroundColor: '#000', borderColor: '#000' },
  catText: { fontSize: 13, fontWeight: '600', color: '#444' },
  catTextActive: { color: '#fff' },

  courseCard: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 14,
  },
  courseIcon: {
    width: 46, height: 46, borderRadius: 12, backgroundColor: '#F5F5F5',
    alignItems: 'center', justifyContent: 'center',
  },
  courseBody: { flex: 1 },
  courseTitle: { fontSize: 15, fontWeight: '600', color: '#000', marginBottom: 3 },
  courseMeta: { fontSize: 12, color: '#888', marginBottom: 6 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  progressTrack: { flex: 1, height: 4, backgroundColor: '#E5E5E5', borderRadius: 2 },
  progressFill: { height: 4, backgroundColor: '#000', borderRadius: 2 },
  progressPct: { fontSize: 11, fontWeight: '600', color: '#000' },
  notStarted: { fontSize: 12, color: '#bbb', fontWeight: '500' },

  overallCard: { backgroundColor: '#000', borderRadius: 16, padding: 20, marginBottom: 16 },
  overallLabel: { fontSize: 12, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 },
  overallScore: { fontSize: 44, fontWeight: '900', color: '#fff', marginBottom: 10 },
  overallTrack: { height: 5, backgroundColor: '#333', borderRadius: 3, marginBottom: 10 },
  overallFill: { height: 5, backgroundColor: '#fff', borderRadius: 3 },
  overallSub: { fontSize: 13, color: '#aaa', lineHeight: 18 },

  topicRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  topicLeft: { flex: 1 },
  topicName: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 6 },
  topicTrack: { height: 5, backgroundColor: '#E5E5E5', borderRadius: 3 },
  topicFill: { height: 5, backgroundColor: '#000', borderRadius: 3 },
  topicFillWeak: { backgroundColor: '#888' },
  topicPct: { fontSize: 13, fontWeight: '700', color: '#000', minWidth: 36, textAlign: 'right' },
  topicPctWeak: { color: '#888' },

  attendSummary: {
    flexDirection: 'row', backgroundColor: '#F7F7F7',
    borderRadius: 14, padding: 16, marginBottom: 16, alignItems: 'center',
  },
  attendStat: { flex: 1, alignItems: 'center' },
  attendStatNum: { fontSize: 22, fontWeight: '900', color: '#000', marginBottom: 4 },
  attendStatLabel: { fontSize: 11, color: '#888', textAlign: 'center', lineHeight: 14 },
  attendDivider: { width: 1, height: 36, backgroundColor: '#E0E0E0' },
  attendRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  attendStatus: {
    width: 28, height: 28, borderRadius: 14, backgroundColor: '#E5E5E5',
    alignItems: 'center', justifyContent: 'center',
  },
  attendStatusAbsent: { backgroundColor: '#000' },
  attendBody: { flex: 1 },
  attendClass: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 2 },
  attendDate: { fontSize: 12, color: '#888' },
  attendLabel: { fontSize: 12, fontWeight: '600', color: '#555' },
  attendLabelAbsent: { color: '#000' },
});
