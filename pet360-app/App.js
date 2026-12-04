import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar as RNStatusBar,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { COLORS, DUMMY_AUTH, FRESH_BOWLS } from './src/theme';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import CreditScoreScreen from './src/screens/CreditScoreScreen';
import LoanScreen from './src/screens/LoanScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const TABS = [
  { key: 'home', label: 'Home', icon: '🐾' },
  { key: 'credit', label: 'Credit Score', icon: '⚡' },
  { key: 'loan', label: 'Loan', icon: '👑' },
  { key: 'profile', label: 'Profile', icon: '👤' },
];

export default function App() {
  const [stage, setStage] = useState('splash'); // 'splash' | 'login' | 'main'
  const [activeTab, setActiveTab] = useState('home');
  const [userPhone, setUserPhone] = useState(DUMMY_AUTH.phone);
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [creditScore, setCreditScore] = useState(785);
  const [activeOrder, setActiveOrder] = useState({
    id: 'P360-482910',
    name: FRESH_BOWLS[0].name,
    price: FRESH_BOWLS[0].price,
  });
  const [approvedLoans, setApprovedLoans] = useState([]);
  const [rsvpedEvents, setRsvpedEvents] = useState(['evt-1']);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleOrderBowl = (bowl) => {
    const newId = 'P360-' + Math.floor(100000 + Math.random() * 899999);
    setActiveOrder({ id: newId, name: bowl.name, price: bowl.price });
    showToast(`Ordered "${bowl.name}" — 30-Min Cold Chain Started!`);
  };

  const handleToggleEvent = (eventId) => {
    if (rsvpedEvents.includes(eventId)) {
      setRsvpedEvents(rsvpedEvents.filter((id) => id !== eventId));
      showToast('Paw Pass reservation removed.');
    } else {
      setRsvpedEvents([...rsvpedEvents, eventId]);
      showToast('VIP Paw Pass Confirmed! See you at the Pet Event.');
    }
  };

  const handleLoanApproved = (loan) => {
    setApprovedLoans([loan, ...approvedLoans]);
  };

  if (stage === 'splash') {
    return (
      <View style={styles.root}>
        <StatusBar style="light" backgroundColor={COLORS.black} />
        <SplashScreen onFinish={() => setStage('login')} />
      </View>
    );
  }

  if (stage === 'login') {
    return (
      <View style={styles.root}>
        <StatusBar style="light" backgroundColor={COLORS.black} />
        <LoginScreen
          onLoginSuccess={(phone) => {
            setUserPhone(phone);
            setActiveTab('home');
            setStage('main');
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar style="light" backgroundColor={COLORS.black} />
      <View style={styles.safeTop} />

      <View style={styles.screenArea}>
        {activeTab === 'home' && (
          <HomeScreen
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
            activeOrder={activeOrder}
            onOrderBowl={handleOrderBowl}
            rsvpedEvents={rsvpedEvents}
            onToggleEvent={handleToggleEvent}
            onSwitchTab={setActiveTab}
          />
        )}
        {activeTab === 'credit' && (
          <CreditScoreScreen
            userPhone={userPhone}
            creditScore={creditScore}
            onUpdateScore={(s) => {
              setCreditScore(s);
              showToast(`Credit Score verified: ${s}/900 (Excellent)`);
            }}
            onSwitchTab={setActiveTab}
          />
        )}
        {activeTab === 'loan' && (
          <LoanScreen
            creditScore={creditScore}
            onLoanApproved={handleLoanApproved}
          />
        )}
        {activeTab === 'profile' && (
          <ProfileScreen
            userPhone={userPhone}
            selectedCity={selectedCity}
            creditScore={creditScore}
            activeOrder={activeOrder}
            approvedLoans={approvedLoans}
            rsvpedEvents={rsvpedEvents}
            onLogout={() => setStage('login')}
          />
        )}
      </View>

      {/* Luxury Floating Toast */}
      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}

      {/* Luxury Noir 4-Tab Bottom Navigation Bar */}
      <View style={styles.bottomBar}>
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tabItem, active && styles.tabItemActive]}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.8}
            >
              <Text style={styles.tabIcon}>{tab.icon}</Text>
              <Text
                style={[styles.tabLabel, active && styles.tabLabelActive]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
              {active ? <View style={styles.activeDot} /> : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  safeTop: {
    height: Platform.OS === 'android' ? RNStatusBar.currentHeight || 28 : 48,
    backgroundColor: COLORS.black,
  },
  screenArea: {
    flex: 1,
  },
  toast: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 88,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    elevation: 8,
  },
  toastText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.obsidian,
    borderTopWidth: 1,
    borderTopColor: COLORS.goldBorder,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    borderRadius: 12,
  },
  tabItemActive: {
    backgroundColor: COLORS.goldSoft,
  },
  tabIcon: {
    fontSize: 18,
    marginBottom: 3,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.silverMuted,
  },
  tabLabelActive: {
    color: COLORS.goldBright,
    fontWeight: '800',
  },
  activeDot: {
    width: 18,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.gold,
    marginTop: 4,
  },
});
