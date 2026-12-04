import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { COLORS, DUMMY_AUTH } from '../theme';

export default function LoginScreen({ onLoginSuccess }) {
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [phone, setPhone] = useState(DUMMY_AUTH.phone);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleSendOtp = () => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned !== DUMMY_AUTH.phone) {
      setError(`Use demo number ${DUMMY_AUTH.phone} to sign in.`);
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOtp = () => {
    if (otp.trim() !== DUMMY_AUTH.otp) {
      setError(`Invalid OTP. Please enter ${DUMMY_AUTH.otp}.`);
      return;
    }
    setError('');
    onLoginSuccess(phone);
  };

  const handleQuickDemo = () => {
    setPhone(DUMMY_AUTH.phone);
    setOtp(DUMMY_AUTH.otp);
    setError('');
    setStep('otp');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.root}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Brand Identity */}
        <View style={styles.brandHeader}>
          <View style={styles.logoBox}>
            <Image
              source={require('../../assets/pet360-logo.webp')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.vipPill}>
            <Text style={styles.vipPillText}>PET360 BLACK CLUB</Text>
          </View>
          <Text style={styles.heading}>
            Welcome, <Text style={styles.goldText}>Pet Parent</Text>
          </Text>
          <Text style={styles.subheading}>
            30-min fresh pet food delivery, weekend Tier-1 pet events &amp; instant pet finance.
          </Text>
        </View>

        {/* Auth Card */}
        <View style={styles.card}>
          {step === 'phone' ? (
            <>
              <Text style={styles.label}>MOBILE NUMBER</Text>
              <View style={styles.phoneRow}>
                <View style={styles.countryCode}>
                  <Text style={styles.countryText}>+91</Text>
                </View>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={(t) => {
                    setPhone(t.replace(/[^0-9]/g, '').slice(0, 10));
                    setError('');
                  }}
                  placeholder="8076990197"
                  placeholderTextColor={COLORS.silverMuted}
                  keyboardType="number-pad"
                  maxLength={10}
                />
              </View>

              <Text style={styles.hint}>
                Demo Login: <Text style={styles.goldBold}>8076990197</Text> · OTP:{' '}
                <Text style={styles.goldBold}>1234</Text>
              </Text>

              {error ? <Text style={styles.errorText}>{error}</Text> : null}

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={handleSendOtp}
                activeOpacity={0.86}
              >
                <Text style={styles.primaryBtnText}>Send OTP →</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <View style={styles.otpHeaderRow}>
                <Text style={styles.label}>ENTER 4-DIGIT OTP</Text>
                <TouchableOpacity onPress={() => { setStep('phone'); setOtp(''); setError(''); }}>
                  <Text style={styles.changeLink}>Change +91 {phone}</Text>
                </TouchableOpacity>
              </View>

              <TextInput
                style={styles.otpInput}
                value={otp}
                onChangeText={(t) => {
                  setOtp(t.replace(/[^0-9]/g, '').slice(0, 4));
                  setError('');
                }}
                placeholder="• • • •"
                placeholderTextColor={COLORS.silverMuted}
                keyboardType="number-pad"
                maxLength={4}
                autoFocus
              />

              <Text style={styles.hint}>
                OTP sent to +91 {phone}. Enter <Text style={styles.goldBold}>1234</Text>
              </Text>

              {error ? <Text style={styles.errorText}>{error}</Text> : null}

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={handleVerifyOtp}
                activeOpacity={0.86}
              >
                <Text style={styles.primaryBtnText}>Verify &amp; Continue</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={() => {
                  setOtp(DUMMY_AUTH.otp);
                  setError('');
                }}
                activeOpacity={0.85}
              >
                <Text style={styles.secondaryBtnText}>Auto-Fill OTP (1234)</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* One-Tap Demo Shortcut */}
        <TouchableOpacity
          style={styles.demoStrip}
          onPress={handleQuickDemo}
          activeOpacity={0.8}
        >
          <Text style={styles.demoStripText}>
            ⚡ Quick Fill Demo Credentials (8076990197 / 1234)
          </Text>
        </TouchableOpacity>

        <Text style={styles.legal}>
          Curated for Pet Parents (25–45) across Mumbai, Bengaluru, Delhi NCR, Hyderabad &amp; Pune.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoBox: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: COLORS.obsidian,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 14,
  },
  vipPill: {
    backgroundColor: COLORS.goldSoft,
    borderColor: COLORS.goldBorder,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 12,
  },
  vipPillText: {
    color: COLORS.goldBright,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
  },
  goldText: {
    color: COLORS.gold,
  },
  subheading: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.ivoryMuted,
    textAlign: 'center',
    maxWidth: 320,
  },
  card: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    padding: 22,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.goldBright,
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  countryCode: {
    backgroundColor: COLORS.charcoal,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 54,
    justifyContent: 'center',
  },
  countryText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 16,
  },
  input: {
    flex: 1,
    height: 54,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 1,
  },
  otpHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  changeLink: {
    color: COLORS.ivoryMuted,
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  otpInput: {
    height: 60,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    borderRadius: 16,
    color: COLORS.goldBright,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 16,
  },
  hint: {
    marginTop: 12,
    fontSize: 12.5,
    color: COLORS.silverMuted,
  },
  goldBold: {
    color: COLORS.goldBright,
    fontWeight: '700',
  },
  errorText: {
    marginTop: 10,
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: '600',
  },
  primaryBtn: {
    marginTop: 18,
    backgroundColor: COLORS.gold,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: COLORS.black,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  secondaryBtn: {
    marginTop: 10,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    color: COLORS.goldBright,
    fontSize: 14,
    fontWeight: '700',
  },
  demoStrip: {
    marginTop: 16,
    backgroundColor: COLORS.charcoal,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  demoStripText: {
    color: COLORS.ivoryMuted,
    fontSize: 12.5,
    fontWeight: '600',
  },
  legal: {
    marginTop: 22,
    fontSize: 11.5,
    color: COLORS.silverMuted,
    textAlign: 'center',
    lineHeight: 17,
  },
});
