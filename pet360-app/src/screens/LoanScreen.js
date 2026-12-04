import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import { COLORS } from '../theme';

const PURPOSES = [
  'Vet Care & Surgery',
  'Annual Fresh Food Plan',
  'Pet Travel & Relocation',
  'Personal Credit Line',
];

const AMOUNTS = [25000, 50000, 100000, 250000, 500000];
const TENURES = [3, 6, 12, 18, 24];

export default function LoanScreen({ creditScore, onLoanApproved }) {
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [amount, setAmount] = useState(100000);
  const [months, setMonths] = useState(12);
  const [modalVisible, setModalVisible] = useState(false);
  const [lastRefId, setLastRefId] = useState('');

  const annualRate = creditScore >= 750 ? 10.5 : 13.5;
  const r = annualRate / 12 / 100;
  const emi = Math.round(
    (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
  );
  const totalPayable = emi * months;
  const totalInterest = totalPayable - amount;

  const formatINR = (num) => '₹' + num.toLocaleString('en-IN');

  const handleApply = () => {
    const refId = 'P360-LN-' + Math.floor(10000 + Math.random() * 89999);
    setLastRefId(refId);
    onLoanApproved({
      id: refId,
      purpose,
      amount,
      months,
      emi,
      rate: annualRate,
      status: 'Pre-Approved',
    });
    setModalVisible(true);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>PET360 INSTANT CREDIT</Text>
      <Text style={styles.title}>Pet Care &amp; Instant Loans</Text>
      <Text style={styles.subtitle}>
        Credit Score <Text style={styles.goldBold}>{creditScore}</Text> unlocks instant approval up to ₹5,00,000 at {annualRate}% p.a. with zero hidden fees.
      </Text>

      {/* Loan Purpose Selection */}
      <Text style={styles.label}>SELECT LOAN PURPOSE</Text>
      <View style={styles.chipWrap}>
        {PURPOSES.map((item) => {
          const active = item === purpose;
          return (
            <TouchableOpacity
              key={item}
              onPress={() => setPurpose(item)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Interactive Loan Amount Calculator Card */}
      <View style={styles.calcCard}>
        <View style={styles.amountHeader}>
          <Text style={styles.label}>LOAN AMOUNT</Text>
          <Text style={styles.bigAmount}>{formatINR(amount)}</Text>
        </View>

        <View style={styles.stepperRow}>
          <TouchableOpacity
            style={styles.stepBtn}
            onPress={() => setAmount(Math.max(10000, amount - 10000))}
          >
            <Text style={styles.stepBtnText}>− ₹10k</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.stepBtn}
            onPress={() => setAmount(Math.min(500000, amount + 10000))}
          >
            <Text style={styles.stepBtnText}>+ ₹10k</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.presetRow}>
          {AMOUNTS.map((val) => (
            <TouchableOpacity
              key={val}
              onPress={() => setAmount(val)}
              style={[styles.miniPill, amount === val && styles.miniPillActive]}
            >
              <Text
                style={[
                  styles.miniPillText,
                  amount === val && styles.miniPillTextActive,
                ]}
              >
                ₹{val / 1000}k
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.label, { marginTop: 18 }]}>REPAYMENT TENURE</Text>
        <View style={styles.presetRow}>
          {TENURES.map((m) => (
            <TouchableOpacity
              key={m}
              onPress={() => setMonths(m)}
              style={[styles.miniPill, months === m && styles.miniPillActive]}
            >
              <Text
                style={[
                  styles.miniPillText,
                  months === m && styles.miniPillTextActive,
                ]}
              >
                {m}M
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Live Luxury Gold EMI Breakdown */}
      <View style={styles.emiCard}>
        <Text style={styles.kicker}>MONTHLY EMI ESTIMATE</Text>
        <Text style={styles.emiValue}>{formatINR(emi)} / mo</Text>
        <View style={styles.emiDivider} />
        <View style={styles.emiRow}>
          <Text style={styles.emiKey}>Interest Rate (Gold Tier)</Text>
          <Text style={styles.emiVal}>{annualRate}% p.a.</Text>
        </View>
        <View style={styles.emiRow}>
          <Text style={styles.emiKey}>Total Interest</Text>
          <Text style={styles.emiVal}>{formatINR(totalInterest)}</Text>
        </View>
        <View style={styles.emiRow}>
          <Text style={styles.emiKey}>Total Payable ({months} Months)</Text>
          <Text style={styles.emiValGold}>{formatINR(totalPayable)}</Text>
        </View>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handleApply}
          activeOpacity={0.86}
        >
          <Text style={styles.primaryBtnText}>
            Apply &amp; Get Instant Approval →
          </Text>
        </TouchableOpacity>
      </View>

      {/* Instant Approval Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.checkCircle}>
              <Text style={styles.checkMark}>✓</Text>
            </View>
            <Text style={styles.kicker}>INSTANT SANCTION APPROVED</Text>
            <Text style={styles.modalTitle}>{formatINR(amount)} Approved!</Text>
            <Text style={styles.modalBody}>
              Purpose: {purpose}{'\n'}
              Monthly EMI: {formatINR(emi)} × {months} months{'\n'}
              Reference ID: {lastRefId}
            </Text>
            <Text style={styles.modalHint}>
              Saved to your Profile tab under Active Loans.
            </Text>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.primaryBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.black },
  content: { padding: 18, paddingBottom: 36 },
  kicker: { fontSize: 10.5, fontWeight: '800', color: COLORS.gold, letterSpacing: 1.4 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.white, marginTop: 4 },
  subtitle: { fontSize: 13.5, color: COLORS.ivoryMuted, marginTop: 6, lineHeight: 20, marginBottom: 18 },
  goldBold: { color: COLORS.goldBright, fontWeight: '800' },

  label: { fontSize: 10.5, fontWeight: '700', color: COLORS.goldBright, letterSpacing: 1.2, marginBottom: 8 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: COLORS.obsidian,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: { backgroundColor: COLORS.gold, borderColor: COLORS.gold },
  chipText: { color: COLORS.ivoryMuted, fontSize: 12.5, fontWeight: '600' },
  chipTextActive: { color: COLORS.black, fontWeight: '800' },

  calcCard: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    padding: 18,
    marginBottom: 16,
  },
  amountHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bigAmount: { fontSize: 26, fontWeight: '800', color: COLORS.white },
  stepperRow: { flexDirection: 'row', gap: 10, marginTop: 12, marginBottom: 12 },
  stepBtn: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: { color: COLORS.goldBright, fontWeight: '800', fontSize: 13.5 },
  presetRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 6 },
  miniPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  miniPillActive: { backgroundColor: COLORS.gold, borderColor: COLORS.gold },
  miniPillText: { color: COLORS.ivoryMuted, fontSize: 12, fontWeight: '700' },
  miniPillTextActive: { color: COLORS.black, fontWeight: '800' },

  emiCard: {
    backgroundColor: COLORS.charcoal,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    padding: 20,
  },
  emiValue: { fontSize: 32, fontWeight: '800', color: COLORS.white, marginTop: 4 },
  emiDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: 14 },
  emiRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  emiKey: { color: COLORS.ivoryMuted, fontSize: 13 },
  emiVal: { color: COLORS.white, fontSize: 13.5, fontWeight: '700' },
  emiValGold: { color: COLORS.goldBright, fontSize: 14.5, fontWeight: '800' },

  primaryBtn: {
    marginTop: 14,
    backgroundColor: COLORS.gold,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  primaryBtnText: { color: COLORS.black, fontWeight: '800', fontSize: 15 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.78)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    padding: 24,
    alignItems: 'center',
  },
  checkCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  checkMark: { color: COLORS.black, fontSize: 30, fontWeight: '900' },
  modalTitle: { fontSize: 24, fontWeight: '800', color: COLORS.white, marginTop: 6 },
  modalBody: {
    marginTop: 10,
    fontSize: 13.5,
    color: COLORS.ivoryMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  modalHint: { marginTop: 10, fontSize: 12, color: COLORS.success, fontWeight: '600' },
});
