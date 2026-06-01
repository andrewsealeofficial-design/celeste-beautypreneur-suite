import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

const INBOX = [
  {
    id: '1', sender: 'Coach Celeste', role: 'Mentor',
    preview: "Great progress on your business plan! Let's schedule a call to review your marketing strategy.",
    time: '2h ago', unread: true, avatar: 'C',
  },
  {
    id: '2', sender: 'Ms. Rivera', role: 'Instructor',
    preview: "Your assignment on hair color theory has been graded. Check your score and feedback.",
    time: '5h ago', unread: true, avatar: 'R',
  },
  {
    id: '3', sender: 'Tanisha R.', role: 'Partner',
    preview: "Did you check in today? We're both at 7 days — let's keep the streak going!",
    time: '1d ago', unread: false, avatar: 'T',
  },
  {
    id: '4', sender: 'Coach Celeste', role: 'Mentor',
    preview: "I left voice feedback on your salon layout submission. Take a listen!",
    time: '2d ago', unread: false, avatar: 'C',
  },
];

const LEADERBOARD = [
  { rank: 1, name: 'Tanisha R.', streak: 14, pct: 82, you: false },
  { rank: 2, name: 'Maya J.', streak: 7, pct: 65, you: true },
  { rank: 3, name: 'Jordan M.', streak: 5, pct: 58, you: false },
  { rank: 4, name: 'Amara S.', streak: 3, pct: 51, you: false },
  { rank: 5, name: 'Keisha P.', streak: 2, pct: 44, you: false },
];

const FORUM = [
  { id: '1', title: 'Tips for the state board practical exam?', replies: 12, author: 'Maya J.', time: '4h ago' },
  { id: '2', title: 'How did you price your first services?', replies: 8, author: 'Priya W.', time: '1d ago' },
  { id: '3', title: 'Anyone using GlossGenius for booking?', replies: 5, author: 'Tanisha R.', time: '2d ago' },
  { id: '4', title: 'Best study resources for chemical services?', replies: 19, author: 'Jordan M.', time: '3d ago' },
];

const EVENTS = [
  { id: '1', title: 'CBA Summer Bootcamp', month: 'JUN', day: '10', location: 'Charlotte, NC', spots: 8 },
  { id: '2', title: 'Pop-Up Boutique', month: 'JUN', day: '8', location: 'CBA Charlotte', spots: null },
  { id: '3', title: 'Networking Night', month: 'JUN', day: '18', location: 'CBA Charlotte', spots: 20 },
  { id: '4', title: 'State Board Prep Workshop', month: 'JUN', day: '22', location: 'Online', spots: 30 },
];

const PARTNER = {
  name: 'Tanisha R.',
  streak: 14,
  goal: 'Pass state board by August',
  lastCheckIn: 'Today',
  sharedTasks: [
    { task: 'Complete Hair Color module', done: true },
    { task: 'Review Chemical Services notes', done: true },
    { task: 'Practice practical exam techniques', done: false },
    { task: 'Watch state board prep video series', done: false },
  ],
};

export default function CommunityScreen() {
  const [activeTab, setActiveTab] = useState<'inbox' | 'leaderboard' | 'forum' | 'events'>('inbox');
  const unreadCount = INBOX.filter(m => m.unread).length;

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.title}>Community</Text>
        <TouchableOpacity style={s.addBtn}>
          <Ionicons name="add" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={s.tabs}>
        {(['inbox', 'leaderboard', 'forum', 'events'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[s.tab, activeTab === tab && s.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <View style={s.tabInner}>
              <Text style={[s.tabText, activeTab === tab && s.tabTextActive]}>
                {tab === 'inbox' ? 'Inbox' : tab === 'leaderboard' ? 'Ranks' : tab === 'forum' ? 'Forum' : 'Events'}
              </Text>
              {tab === 'inbox' && unreadCount > 0 && (
                <View style={s.tabBadge}><Text style={s.tabBadgeText}>{unreadCount}</Text></View>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>

        {/* Inbox */}
        {activeTab === 'inbox' && (
          <View style={{ paddingTop: 8 }}>
            {/* Accountability Partner */}
            <View style={s.partnerCard}>
              <View style={s.partnerTop}>
                <View style={s.partnerAvatar}><Text style={s.partnerAvatarText}>{PARTNER.name[0]}</Text></View>
                <View style={s.partnerInfo}>
                  <Text style={s.partnerLabel}>Accountability Partner</Text>
                  <Text style={s.partnerName}>{PARTNER.name}</Text>
                  <Text style={s.partnerStreak}>{PARTNER.streak} day streak</Text>
                </View>
                <TouchableOpacity style={s.checkInBtn}>
                  <Text style={s.checkInBtnText}>Check In</Text>
                </TouchableOpacity>
              </View>
              <View style={s.sharedGoal}>
                <Ionicons name="flag-outline" size={13} color="#888" />
                <Text style={s.sharedGoalText}>Goal: {PARTNER.goal}</Text>
              </View>
              <View style={s.taskList}>
                {PARTNER.sharedTasks.map((t, i) => (
                  <View key={i} style={s.taskRow}>
                    <Ionicons
                      name={t.done ? 'checkmark-circle' : 'ellipse-outline'}
                      size={16}
                      color={t.done ? '#000' : '#ccc'}
                    />
                    <Text style={[s.taskText, t.done && s.taskTextDone]}>{t.task}</Text>
                  </View>
                ))}
              </View>
            </View>

            <Text style={s.inboxSectionLabel}>Messages</Text>
            {INBOX.map(msg => (
              <TouchableOpacity key={msg.id} style={[s.msgCard, msg.unread && s.msgCardUnread]} activeOpacity={0.8}>
                <View style={[s.msgAvatar, msg.unread && s.msgAvatarUnread]}>
                  <Text style={[s.msgAvatarText, msg.unread && s.msgAvatarTextUnread]}>{msg.avatar}</Text>
                </View>
                <View style={s.msgBody}>
                  <View style={s.msgTop}>
                    <Text style={s.msgSender}>{msg.sender}</Text>
                    <Text style={s.msgTime}>{msg.time}</Text>
                  </View>
                  <Text style={s.msgRole}>{msg.role}</Text>
                  <Text style={s.msgPreview} numberOfLines={2}>{msg.preview}</Text>
                </View>
                {msg.unread && <View style={s.unreadDot} />}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Leaderboard */}
        {activeTab === 'leaderboard' && (
          <View style={{ paddingTop: 16 }}>
            <Text style={s.leaderTitle}>May 2026 Cohort Rankings</Text>
            <Text style={s.leaderSub}>Ranked by completion % + streak. Opt-in only.</Text>
            {LEADERBOARD.map(entry => (
              <View key={entry.rank} style={[s.leaderRow, entry.you && s.leaderRowYou]}>
                <Text style={[s.leaderRank, entry.you && s.leaderRankYou, entry.rank <= 3 && s.leaderRankTop]}>
                  #{entry.rank}
                </Text>
                <View style={[s.leaderAvatar, entry.you && s.leaderAvatarYou]}>
                  <Text style={[s.leaderAvatarText, entry.you && s.leaderAvatarTextYou]}>
                    {entry.name[0]}
                  </Text>
                </View>
                <View style={s.leaderInfo}>
                  <Text style={[s.leaderName, entry.you && s.leaderNameYou]}>
                    {entry.name}{entry.you ? ' (You)' : ''}
                  </Text>
                  <Text style={[s.leaderStats, entry.you && s.leaderStatsYou]}>
                    {entry.streak}d streak · {entry.pct}% complete
                  </Text>
                </View>
                <View style={[s.leaderBar, entry.you && s.leaderBarYou]}>
                  <View style={[s.leaderBarFill, { width: `${entry.pct}%` as any }, entry.you && s.leaderBarFillYou]} />
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Forum */}
        {activeTab === 'forum' && (
          <View style={{ paddingTop: 8 }}>
            <TouchableOpacity style={s.newThreadBtn}>
              <Ionicons name="add" size={18} color="#fff" />
              <Text style={s.newThreadBtnText}>Start a Discussion</Text>
            </TouchableOpacity>
            {FORUM.map(thread => (
              <TouchableOpacity key={thread.id} style={s.threadCard} activeOpacity={0.8}>
                <View style={s.threadBody}>
                  <Text style={s.threadTitle}>{thread.title}</Text>
                  <View style={s.threadMeta}>
                    <Text style={s.threadAuthor}>{thread.author}</Text>
                    <Text style={s.threadDot}> · </Text>
                    <Text style={s.threadTime}>{thread.time}</Text>
                  </View>
                </View>
                <View style={s.threadReplies}>
                  <Ionicons name="chatbubbles-outline" size={14} color="#888" />
                  <Text style={s.threadRepliesText}>{thread.replies}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Events */}
        {activeTab === 'events' && (
          <View style={{ paddingTop: 8 }}>
            {EVENTS.map(event => (
              <TouchableOpacity key={event.id} style={s.eventCard} activeOpacity={0.8}>
                <View style={s.eventDate}>
                  <Text style={s.eventMonth}>{event.month}</Text>
                  <Text style={s.eventDay}>{event.day}</Text>
                </View>
                <View style={s.eventBody}>
                  <Text style={s.eventTitle}>{event.title}</Text>
                  <View style={s.eventLocation}>
                    <Ionicons name="location-outline" size={13} color="#888" />
                    <Text style={s.eventLocationText}>{event.location}</Text>
                  </View>
                  {event.spots !== null && <Text style={s.eventSpots}>{event.spots} spots left</Text>}
                </View>
                <TouchableOpacity style={s.rsvpBtn}>
                  <Text style={s.rsvpBtnText}>RSVP</Text>
                </TouchableOpacity>
              </TouchableOpacity>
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
  addBtn: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: '#F5F5F5',
    alignItems: 'center', justifyContent: 'center',
  },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: '#000' },
  tabInner: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tabText: { fontSize: 13, fontWeight: '600', color: '#888' },
  tabTextActive: { color: '#000' },
  tabBadge: {
    backgroundColor: '#000', width: 18, height: 18, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center',
  },
  tabBadgeText: { fontSize: 10, fontWeight: '700', color: '#fff' },
  scroll: { flex: 1, paddingHorizontal: 24 },

  partnerCard: {
    backgroundColor: '#F7F7F7', borderRadius: 16, padding: 16, marginBottom: 20, marginTop: 12,
  },
  partnerTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  partnerAvatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#000',
    alignItems: 'center', justifyContent: 'center',
  },
  partnerAvatarText: { fontSize: 18, fontWeight: '800', color: '#fff' },
  partnerInfo: { flex: 1 },
  partnerLabel: { fontSize: 10, color: '#888', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  partnerName: { fontSize: 15, fontWeight: '700', color: '#000' },
  partnerStreak: { fontSize: 12, color: '#888' },
  checkInBtn: { backgroundColor: '#000', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  checkInBtnText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  sharedGoal: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  sharedGoalText: { fontSize: 13, color: '#888', flex: 1 },
  taskList: { gap: 8 },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  taskText: { fontSize: 13, color: '#333', flex: 1 },
  taskTextDone: { color: '#aaa', textDecorationLine: 'line-through' },

  inboxSectionLabel: {
    fontSize: 13, fontWeight: '700', color: '#aaa',
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10,
  },
  msgCard: {
    flexDirection: 'row', alignItems: 'flex-start',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  msgCardUnread: { backgroundColor: '#FAFAFA', marginHorizontal: -24, paddingHorizontal: 24 },
  msgAvatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#E5E5E5',
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  msgAvatarUnread: { backgroundColor: '#000' },
  msgAvatarText: { fontSize: 16, fontWeight: '800', color: '#888' },
  msgAvatarTextUnread: { color: '#fff' },
  msgBody: { flex: 1 },
  msgTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 },
  msgSender: { fontSize: 14, fontWeight: '700', color: '#000' },
  msgTime: { fontSize: 12, color: '#aaa' },
  msgRole: { fontSize: 11, color: '#888', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: '600' },
  msgPreview: { fontSize: 13, color: '#666', lineHeight: 18 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#000', marginTop: 6 },

  leaderTitle: { fontSize: 17, fontWeight: '700', color: '#000', marginBottom: 4 },
  leaderSub: { fontSize: 13, color: '#888', marginBottom: 16 },
  leaderRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  leaderRowYou: { backgroundColor: '#000', marginHorizontal: -24, paddingHorizontal: 24 },
  leaderRank: { fontSize: 14, fontWeight: '700', color: '#888', minWidth: 28 },
  leaderRankYou: { color: '#aaa' },
  leaderRankTop: { color: '#000' },
  leaderAvatar: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: '#F2F2F2',
    alignItems: 'center', justifyContent: 'center',
  },
  leaderAvatarYou: { backgroundColor: '#333' },
  leaderAvatarText: { fontSize: 14, fontWeight: '800', color: '#555' },
  leaderAvatarTextYou: { color: '#fff' },
  leaderInfo: { flex: 1 },
  leaderName: { fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 2 },
  leaderNameYou: { color: '#fff' },
  leaderStats: { fontSize: 12, color: '#888' },
  leaderStatsYou: { color: '#aaa' },
  leaderBar: { width: 48, height: 4, backgroundColor: '#E5E5E5', borderRadius: 2 },
  leaderBarYou: { backgroundColor: '#333' },
  leaderBarFill: { height: 4, backgroundColor: '#000', borderRadius: 2 },
  leaderBarFillYou: { backgroundColor: '#fff' },

  newThreadBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: '#000', paddingVertical: 14, borderRadius: 12, marginVertical: 12,
  },
  newThreadBtnText: { fontSize: 15, fontWeight: '700', color: '#fff' },
  threadCard: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  threadBody: { flex: 1 },
  threadTitle: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 4, lineHeight: 20 },
  threadMeta: { flexDirection: 'row' },
  threadAuthor: { fontSize: 12, color: '#888', fontWeight: '500' },
  threadDot: { fontSize: 12, color: '#ccc' },
  threadTime: { fontSize: 12, color: '#aaa' },
  threadReplies: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  threadRepliesText: { fontSize: 13, color: '#888', fontWeight: '500' },

  eventCard: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 14,
  },
  eventDate: {
    width: 50, alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 10, padding: 8,
  },
  eventMonth: { fontSize: 10, fontWeight: '700', color: '#888', letterSpacing: 0.5 },
  eventDay: { fontSize: 20, fontWeight: '900', color: '#000' },
  eventBody: { flex: 1 },
  eventTitle: { fontSize: 15, fontWeight: '700', color: '#000', marginBottom: 4 },
  eventLocation: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  eventLocationText: { fontSize: 12, color: '#888' },
  eventSpots: { fontSize: 11, color: '#666', fontWeight: '500' },
  rsvpBtn: { backgroundColor: '#000', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 8 },
  rsvpBtnText: { fontSize: 12, fontWeight: '700', color: '#fff' },
});
