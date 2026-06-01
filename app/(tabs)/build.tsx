import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useAuth } from '../../context/auth';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const PLAN_SECTIONS = [
  { id: '1', title: 'Executive Summary', done: true },
  { id: '2', title: 'Business Description', done: true },
  { id: '3', title: 'Market Research', done: true },
  { id: '4', title: 'Services & Pricing', done: true },
  { id: '5', title: 'Marketing Strategy', done: false },
  { id: '6', title: 'Operations Plan', done: false },
  { id: '7', title: 'Financial Projections', done: false },
  { id: '8', title: 'Goals & Milestones', done: false },
];

const GRANTS = [
  {
    id: '1', title: 'CBA Launch Fund', amount: '$500–$2,000',
    deadline: 'June 30', type: 'Grant', status: 'Open',
  },
  {
    id: '2', title: 'Beauty Entrepreneur Award', amount: '$1,500',
    deadline: 'July 15', type: 'Scholarship', status: 'Open',
  },
  {
    id: '3', title: 'Workforce Dev. Grant', amount: 'Up to $5,000',
    deadline: 'Aug 1', type: 'Grant', status: 'Open',
  },
  {
    id: '4', title: 'Celeste Excellence Award', amount: '$750',
    deadline: 'Closed', type: 'Award', status: 'Closed',
  },
];

const REVENUE_LOG = [
  { date: 'May 28', service: 'Full Set Acrylics × 2', amount: 160 },
  { date: 'May 26', service: 'Haircut & Style × 3', amount: 195 },
  { date: 'May 22', service: 'Color Treatment', amount: 220 },
  { date: 'May 20', service: 'Eyebrow Threading × 5', amount: 75 },
];

const TOOLS: { icon: IconName; label: string; desc: string }[] = [
  { icon: 'calculator-outline', label: 'Pricing Calculator', desc: 'Set profitable service rates' },
  { icon: 'people-outline', label: 'Client CRM', desc: 'Track clients & preferences' },
  { icon: 'copy-outline', label: 'Contract Templates', desc: 'Consent forms & policies' },
  { icon: 'card-outline', label: 'Stripe Payments', desc: 'Accept payments (coming soon)' },
];

export default function BuildScreen() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'plan' | 'revenue' | 'grants' | 'tools'>('plan');
  const doneSections = PLAN_SECTIONS.filter(s => s.done).length;
  const planPct = Math.round((doneSections / PLAN_SECTIONS.length) * 100);
  const totalRevenue = REVENUE_LOG.reduce((a, r) => a + r.amount, 0);

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <View>
          <Text style={s.title}>Build</Text>
          <Text style={s.subtitle}>Beautypreneur Suite</Text>
        </View>
        {user?.role !== 'student' && (
          <View style={s.scorePill}>
            <Ionicons name="trending-up" size={14} color="#fff" />
            <Text style={s.scorePillText}>Score: 72</Text>
          </View>
        )}
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>

        {/* Beautypreneur Score Banner */}
        <View style={s.scoreBanner}>
          <View style={s.scoreBannerLeft}>
            <Text style={s.scoreBannerNum}>72</Text>
            <Text style={s.scoreBannerMax}>/100</Text>
          </View>
          <View style={s.scoreBannerRight}>
            <Text style={s.scoreBannerTitle}>Beautypreneur Score</Text>
            <View style={s.scoreBannerTrack}>
              <View style={[s.scoreBannerFill, { width: '72%' }]} />
            </View>
            <Text style={s.scoreBannerTip}>Complete Marketing Strategy → +5 pts</Text>
          </View>
        </View>

        {/* Tab switcher */}
        <View style={s.tabs}>
          {(['plan', 'revenue', 'grants', 'tools'] as const).map(tab => (
            <TouchableOpacity
              key={tab}
              style={[s.tab, activeTab === tab && s.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[s.tabText, activeTab === tab && s.tabTextActive]}>
                {tab === 'plan' ? 'Plan' : tab === 'revenue' ? 'Revenue' : tab === 'grants' ? 'Grants' : 'Tools'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Business Plan Tab */}
        {activeTab === 'plan' && (
          <View style={{ paddingTop: 16 }}>
            <View style={s.planHeader}>
              <View style={s.planProgress}>
                <View style={s.planTrack}>
                  <View style={[s.planFill, { width: `${planPct}%` as any }]} />
                </View>
                <Text style={s.planPct}>{doneSections} of {PLAN_SECTIONS.length} complete</Text>
              </View>
              <TouchableOpacity style={s.editPlanBtn}>
                <Text style={s.editPlanBtnText}>Edit</Text>
              </TouchableOpacity>
            </View>
            {PLAN_SECTIONS.map(section => (
              <TouchableOpacity key={section.id} style={s.planRow} activeOpacity={0.8}>
                <View style={[s.planCheck, section.done && s.planCheckDone]}>
                  {section.done && <Ionicons name="checkmark" size={14} color="#fff" />}
                </View>
                <Text style={[s.planSectionTitle, !section.done && s.planSectionIncomplete]}>
                  {section.title}
                </Text>
                {!section.done && (
                  <View style={s.planIncompleteTag}>
                    <Text style={s.planIncompleteTagText}>Incomplete</Text>
                  </View>
                )}
                <Ionicons name="chevron-forward" size={16} color="#ccc" />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Revenue Tab */}
        {activeTab === 'revenue' && (
          <View style={{ paddingTop: 16 }}>
            <View style={s.revenueCard}>
              <Text style={s.revenueLabel}>May 2026</Text>
              <Text style={s.revenueTotal}>${totalRevenue.toLocaleString()}</Text>
              <View style={s.revenueGoalRow}>
                <View style={s.revenueTrack}>
                  <View style={[s.revenueFill, { width: `${Math.min(100, (totalRevenue / 3000) * 100)}%` as any }]} />
                </View>
                <Text style={s.revenueGoalText}>Goal: $3,000</Text>
              </View>
            </View>
            <View style={s.revenueActions}>
              <TouchableOpacity style={s.addRevenueBtn}>
                <Ionicons name="add" size={18} color="#fff" />
                <Text style={s.addRevenueBtnText}>Log Income</Text>
              </TouchableOpacity>
            </View>
            {REVENUE_LOG.map((item, i) => (
              <View key={i} style={s.revenueRow}>
                <View style={s.revenueRowBody}>
                  <Text style={s.revenueService}>{item.service}</Text>
                  <Text style={s.revenueDate}>{item.date}</Text>
                </View>
                <Text style={s.revenueAmt}>${item.amount}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Grants Tab */}
        {activeTab === 'grants' && (
          <View style={{ paddingTop: 16 }}>
            <Text style={s.grantsIntro}>
              Available funding opportunities for CBA students and beauty professionals.
            </Text>
            {GRANTS.map(grant => (
              <TouchableOpacity
                key={grant.id}
                style={[s.grantCard, grant.status === 'Closed' && s.grantCardClosed]}
                activeOpacity={grant.status === 'Open' ? 0.8 : 1}
                disabled={grant.status === 'Closed'}
              >
                <View style={s.grantTop}>
                  <View style={s.grantTag}>
                    <Text style={s.grantTagText}>{grant.type}</Text>
                  </View>
                  {grant.status === 'Closed' && (
                    <View style={s.grantClosedTag}>
                      <Text style={s.grantClosedTagText}>Closed</Text>
                    </View>
                  )}
                </View>
                <Text style={s.grantTitle}>{grant.title}</Text>
                <Text style={s.grantAmount}>{grant.amount}</Text>
                <View style={s.grantBottom}>
                  <Text style={s.grantDeadline}>Deadline: {grant.deadline}</Text>
                  {grant.status === 'Open' && (
                    <TouchableOpacity style={s.applyBtn}>
                      <Text style={s.applyBtnText}>Apply</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Tools Tab */}
        {activeTab === 'tools' && (
          <View style={{ paddingTop: 16 }}>
            {TOOLS.map(tool => (
              <TouchableOpacity
                key={tool.label}
                style={[s.toolCard, tool.desc.includes('coming soon') && s.toolCardDim]}
                activeOpacity={tool.desc.includes('coming soon') ? 1 : 0.8}
              >
                <View style={s.toolIcon}>
                  <Ionicons name={tool.icon} size={24} color="#000" />
                </View>
                <View style={s.toolBody}>
                  <Text style={s.toolLabel}>{tool.label}</Text>
                  <Text style={s.toolDesc}>{tool.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#ccc" />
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
  subtitle: { fontSize: 13, color: '#888', marginTop: 2 },
  scorePill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: '#000', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20,
  },
  scorePillText: { fontSize: 13, fontWeight: '700', color: '#fff' },
  scroll: { flex: 1, paddingHorizontal: 24 },

  scoreBanner: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#000', borderRadius: 18, padding: 18,
    marginTop: 20, marginBottom: 16, gap: 16,
  },
  scoreBannerLeft: { alignItems: 'center' },
  scoreBannerNum: { fontSize: 40, fontWeight: '900', color: '#fff', lineHeight: 44 },
  scoreBannerMax: { fontSize: 13, color: '#888' },
  scoreBannerRight: { flex: 1 },
  scoreBannerTitle: { fontSize: 15, fontWeight: '700', color: '#fff', marginBottom: 10 },
  scoreBannerTrack: { height: 4, backgroundColor: '#333', borderRadius: 2, marginBottom: 8 },
  scoreBannerFill: { height: 4, backgroundColor: '#fff', borderRadius: 2 },
  scoreBannerTip: { fontSize: 11, color: '#666' },

  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: '#000' },
  tabText: { fontSize: 12, fontWeight: '600', color: '#888' },
  tabTextActive: { color: '#000' },

  planHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  planProgress: { flex: 1 },
  planTrack: { height: 5, backgroundColor: '#E5E5E5', borderRadius: 3, marginBottom: 6 },
  planFill: { height: 5, backgroundColor: '#000', borderRadius: 3 },
  planPct: { fontSize: 12, color: '#888' },
  editPlanBtn: {
    backgroundColor: '#000', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10,
  },
  editPlanBtnText: { fontSize: 13, fontWeight: '700', color: '#fff' },
  planRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 12,
  },
  planCheck: {
    width: 24, height: 24, borderRadius: 12,
    borderWidth: 2, borderColor: '#E0E0E0',
    alignItems: 'center', justifyContent: 'center',
  },
  planCheckDone: { backgroundColor: '#000', borderColor: '#000' },
  planSectionTitle: { flex: 1, fontSize: 15, fontWeight: '600', color: '#000' },
  planSectionIncomplete: { color: '#aaa' },
  planIncompleteTag: {
    backgroundColor: '#F2F2F2', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6,
  },
  planIncompleteTagText: { fontSize: 10, color: '#888', fontWeight: '600' },

  revenueCard: {
    backgroundColor: '#000', borderRadius: 18, padding: 20, marginBottom: 16,
  },
  revenueLabel: { fontSize: 12, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  revenueTotal: { fontSize: 44, fontWeight: '900', color: '#fff', marginBottom: 12 },
  revenueGoalRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  revenueTrack: { flex: 1, height: 4, backgroundColor: '#333', borderRadius: 2 },
  revenueFill: { height: 4, backgroundColor: '#fff', borderRadius: 2 },
  revenueGoalText: { fontSize: 12, color: '#888' },
  revenueActions: { marginBottom: 16 },
  addRevenueBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: '#000', paddingVertical: 14, borderRadius: 12,
  },
  addRevenueBtnText: { fontSize: 15, fontWeight: '700', color: '#fff' },
  revenueRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F2F2F2',
  },
  revenueRowBody: { flex: 1 },
  revenueService: { fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 2 },
  revenueDate: { fontSize: 12, color: '#888' },
  revenueAmt: { fontSize: 16, fontWeight: '800', color: '#000' },

  grantsIntro: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 16 },
  grantCard: {
    borderWidth: 1.5, borderColor: '#E5E5E5', borderRadius: 16,
    padding: 16, marginBottom: 12,
  },
  grantCardClosed: { opacity: 0.5 },
  grantTop: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  grantTag: { backgroundColor: '#F2F2F2', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  grantTagText: { fontSize: 10, fontWeight: '700', color: '#555', textTransform: 'uppercase', letterSpacing: 0.5 },
  grantClosedTag: { backgroundColor: '#E5E5E5', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  grantClosedTagText: { fontSize: 10, fontWeight: '700', color: '#aaa', textTransform: 'uppercase' },
  grantTitle: { fontSize: 16, fontWeight: '700', color: '#000', marginBottom: 4 },
  grantAmount: { fontSize: 20, fontWeight: '900', color: '#000', marginBottom: 10 },
  grantBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  grantDeadline: { fontSize: 13, color: '#888' },
  applyBtn: { backgroundColor: '#000', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10 },
  applyBtnText: { fontSize: 13, fontWeight: '700', color: '#fff' },

  toolCard: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F2F2F2', gap: 14,
  },
  toolCardDim: { opacity: 0.4 },
  toolIcon: {
    width: 48, height: 48, borderRadius: 12, backgroundColor: '#F5F5F5',
    alignItems: 'center', justifyContent: 'center',
  },
  toolBody: { flex: 1 },
  toolLabel: { fontSize: 15, fontWeight: '700', color: '#000', marginBottom: 3 },
  toolDesc: { fontSize: 13, color: '#888' },
});
