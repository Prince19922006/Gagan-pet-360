import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { COLORS } from '../theme';

const FACTORS = [
  { label: 'Payment History', value: '99%', status: 'Excellent', pct: '99%' },
  { label: 'Credit Utilization', value: '18%', status: 'Optimal', pct: '82%' },
  { label: 'Credit Age', value: '4.6 Yrs', status: 'Strong', pct: '76%' },
  { label: 'Active Credit Mix', value: '3 Accounts', status: 'Balanced', pct: '88%' },
];

export default function CreditScoreScreen({
  userPhone,
  creditScore,
  onUpdateScore,
  onSwitchTab,
}) {
  const [fullName, setFullName] = useState('Aarav Sharma');
  const [pan, setPan] = useState('ABCDE1234F');
  const [checking, setChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState('Updated just now • Zero score impact');

  const handleCheckScore = () => {
    setChecking(true);
    setTimeout(() => {
      const nextScore = pan.trim().length >= 10 ? 785 : 748;
      onUpdateScore(nextScore);
      setLastChecked('Verified via Bureau Soft-Pull • Today');
      setChecking(false);
    }, 900);
  };

  const scorePct = Math.min(100, Math.round(((creditScore - 300) / 600) * 100));

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>PET360 FINCLUB • FREE SOFT PULL</Text>
      <Text style={styles.title}>Check Your Credit Score</Text>
      <Text style={styles.subtitle}>
        Instant credit health report for +91 {userPhone} — unlock 0% Vet EMI &amp; pre-approved pet care loans.
      </Text>

      {/* Luxury Gold Score Gauge Card */}
      <View style={styles.gaugeCard}>
        <View style={styles.scoreRingOuter}>
          <View style={styles.scoreRingInner}>
            <Text style={styles.scoreBand}>EXCELLENT</Text>
            <Text style={styles.scoreValue}>{creditScore}</Text>
            <Text style={styles.scoreOutOf}>out of 900</Text>
          </View>
        </View>

        <View style={styles.meterLabels}>
          <Text style={styles.meterNum}>300</Text>
          <Text style={styles.meterCenter}>Top 12% in Tier-1 Pet Parents</Text>
          <Text style={styles.meterNum}>900</Text>
        </View>
        <View style={styles.meterTrack}>
          <View style={[styles.meterFill, { width: `${scorePct}%` }]} />
        </View>

        <Text style={styles.checkedMeta}>✓ {lastChecked}</Text>
      </View>

      {/* Interactive Instant Check / Refresh Form */}
      <View style={styles.formCard}>
        <Text style={styles.cardHeading}>Refresh Your Live Credit Report</Text>
        <Text style={styles.label}>FULL NAME (AS ON PAN)</Text>
        <TextInput
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter full name"
          placeholderTextColor={COLORS.silverMuted}
        />

        <Text style={[styles.label, { marginTop: 12 }]}>PAN NUMBER</Text>
        <TextInput
          style={styles.input}
          value={pan}
          onChangeText={(t) => setPan(t.toUpperCase().slice(0, 10))}
          placeholder="ABCDE1234F"
          placeholderTextColor={COLORS.silverMuted}
          autoCapitalize="characters"
          maxLength={10}
        />

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handleCheckScore}
          disabled={checking}
          activeOpacity={0.85}
        >
          {checking ? (
            <ActivityIndicator color={COLORS.black} />
          ) : (
            <Text style={styles.primaryBtnText}>Check Credit Score Now</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* 4 Credit Health Factors */}
      <Text style={styles.sectionTitle}>Score Breakdown</Text>
      <View style={styles.grid}>
        {FACTORS.map((f) => (
          <View key={f.label} style={styles.factorCard}>
            <Text style={styles.factorStatus}>{f.status}</Text>
            <Text style={styles.factorVal}>{f.value}</Text>
            <Text style={styles.factorLabel}>{f.label}</Text>
            <View style={styles.miniTrack}>
              <View style={[styles.miniFill, { width: f.pct }]} />
            </View>
          </View>
        ))}
      </View>

      {/* Unlocked Perks + Direct CTA to Loan Tab */}
      <View style={styles.perkCard}>
        <Text style={styles.kicker}>UNLOCKED WITH {creditScore} SCORE</Text>
        <Text style={styles.perkTitle}>You Are Pre-Approved For ₹5,00,000</Text>
        <Text style={styles.perkBody}>
          • 10.5% p.a. luxury member rate{'\n'}
          • 0% EMI on Pet360 Annual Fresh Meal Plans{'\n'}
          • Instant Vet Hospital Emergency Disbursal in 5 mins
        </Text>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => onSwitchTab('loan')}
        >
          <Text style={styles.primaryBtnText}>View Pre-Approved Loans →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.black },
  content: { padding: 18, paddingBottom: 36 },
  kicker: { fontSize: 10.5, fontWeight: '800', color: COLORS.gold, letterSpacing: 1.4 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.white, marginTop: 4 },
  subtitle: { fontSize: 13.5, color: COLORS.ivoryMuted, marginTop: 6, lineHeight: 20, marginBottom: 18 },

  gaugeCard: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: COLORS.goldBorder,
    padding: 22,
    alignItems: 'center',
    marginBottom: 18,
  },
  scoreRingOuter: {
    width: 176,
    height: 176,
    borderRadius: 88,
    borderWidth: 6,
    borderColor: COLORS.gold,
    backgroundColor: COLORS.charcoal,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
    marginBottom: 18,
  },
  scoreRingInner: { alignItems: 'center' },
  scoreBand: { fontSize: 11, fontWeight: '800', color: COLORS.goldBright, letterSpacing: 1.6 },
  scoreValue: { fontSize: 48, fontWeight: '800', color: COLORS.white, lineHeight: 54 },
  scoreOutOf: { fontSize: 12, color: COLORS.silverMuted },

  meterLabels: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  meterNum: { fontSize: 11, color: COLORS.silverMuted, fontWeight: '700' },
  meterCenter: { fontSize: 11.5, color: COLORS.goldBright, fontWeight: '700' },
  meterTrack: { width: '100%', height: 8, backgroundColor: COLORS.charcoal, borderRadius: 8, overflow: 'hidden' },
  meterFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: 8 },
  checkedMeta: { marginTop: 12, fontSize: 12, color: COLORS.success, fontWeight: '600' },

  formCard: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    marginBottom: 22,
  },
  cardHeading: { fontSize: 16.5, fontWeight: '700', color: COLORS.white, marginBottom: 14 },
  label: { fontSize: 10.5, fontWeight: '700', color: COLORS.goldBright, letterSpacing: 1.1, marginBottom: 6 },
  input: {
    height: 48,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  primaryBtn: {
    marginTop: 16,
    backgroundColor: COLORS.gold,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: COLORS.black, fontWeight: '800', fontSize: 15 },

  sectionTitle: { fontSize: 18, fontWeight: '800', color: COLORS.white, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 20 },
  factorCard: {
    width: '48%',
    backgroundColor: COLORS.obsidian,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  factorStatus: { fontSize: 10.5, fontWeight: '700', color: COLORS.gold },
  factorVal: { fontSize: 21, fontWeight: '800', color: COLORS.white, marginTop: 4 },
  factorLabel: { fontSize: 12, color: COLORS.ivoryMuted, marginTop: 2 },
  miniTrack: { height: 4, backgroundColor: COLORS.charcoal, borderRadius: 4, marginTop: 10, overflow: 'hidden' },
  miniFill: { height: '100%', backgroundColor: COLORS.gold },

  perkCard: {
    backgroundColor: COLORS.charcoal,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    padding: 18,
  },
  perkTitle: { fontSize: 18, fontWeight: '800', color: COLORS.white, marginTop: 4 },
  perkBody: { fontSize: 13, color: COLORS.ivoryMuted, marginTop: 8, lineHeight: 21 },
});
