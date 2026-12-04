import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { COLORS, CITIES, FRESH_BOWLS, PET_EVENTS } from '../theme';

const TRACK_STAGES = [
  { label: 'Kitchen Packing', eta: '26 mins', pct: '30%' },
  { label: '4°C Thermal Seal', eta: '18 mins', pct: '58%' },
  { label: 'EV Rider En Route', eta: '9 mins', pct: '82%' },
  { label: 'Delivered Fresh!', eta: 'Arrived', pct: '100%' },
];

export default function HomeScreen({
  selectedCity,
  onSelectCity,
  activeOrder,
  onOrderBowl,
  rsvpedEvents,
  onToggleEvent,
  onSwitchTab,
}) {
  const [stageIdx, setStageIdx] = useState(1);
  const currentStage = TRACK_STAGES[stageIdx];

  const cityEvents = PET_EVENTS.filter(
    (e) => e.city === selectedCity || selectedCity === 'Mumbai'
  ).slice(0, 3);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Luxury Brand Bar */}
      <View style={styles.topRow}>
        <View style={styles.brandGroup}>
          <Image
            source={require('../../assets/pet360-logo.webp')}
            style={styles.miniLogo}
            resizeMode="contain"
          />
          <View>
            <Text style={styles.brandName}>
              Pet<Text style={styles.gold}>360</Text>
            </Text>
            <Text style={styles.subCity}>⚡ 30-Min Cold-Chain • {selectedCity}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.creditChip}
          onPress={() => onSwitchTab('credit')}
        >
          <Text style={styles.creditChipText}>★ 785 Score</Text>
        </TouchableOpacity>
      </View>

      {/* Tier-1 City Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.cityScroll}
        contentContainerStyle={styles.cityRow}
      >
        {CITIES.map((city) => {
          const active = city === selectedCity;
          return (
            <TouchableOpacity
              key={city}
              onPress={() => onSelectCity(city)}
              style={[styles.cityPill, active && styles.cityPillActive]}
            >
              <Text style={[styles.cityText, active && styles.cityTextActive]}>
                {city}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Luxury Hero Banner */}
      <View style={styles.heroCard}>
        <Image
          source={require('../../assets/hero-pet-delivery.webp')}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay}>
          <View style={styles.heroTag}>
            <Text style={styles.heroTagText}>DELIVERED IN 30 MINS</Text>
          </View>
          <Text style={styles.heroTitle}>Fresh Gourmet Pet Bowls</Text>
          <Text style={styles.heroSub}>
            Vet-checked human-grade nutrition for Tier-1 pet parents. Zero fillers, 4°C chill.
          </Text>
        </View>
      </View>

      {/* Live 30-Min Active Order Tracker */}
      <View style={styles.trackerCard}>
        <View style={styles.trackerTop}>
          <View>
            <Text style={styles.kicker}>LIVE 30-MIN TRACKING</Text>
            <Text style={styles.trackerItem}>{activeOrder.name}</Text>
            <Text style={styles.trackerMeta}>
              Order {activeOrder.id} • {currentStage.label} • 4.1°C Chill
            </Text>
          </View>
          <View style={styles.etaBadge}>
            <Text style={styles.etaText}>{currentStage.eta}</Text>
          </View>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: currentStage.pct }]} />
        </View>
        <View style={styles.trackerFooter}>
          <Text style={styles.riderText}>🛵 EV Rider Aarav K. • {selectedCity} Hub</Text>
          <TouchableOpacity
            onPress={() => setStageIdx((stageIdx + 1) % TRACK_STAGES.length)}
            style={styles.stepBtn}
          >
            <Text style={styles.stepBtnText}>Simulate Next →</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Signature 30-Min Fresh Bowls */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>30-Min Fresh Menu</Text>
        <Text style={styles.sectionBadge}>PURE PROTEIN</Text>
      </View>

      {FRESH_BOWLS.map((bowl) => (
        <View key={bowl.id} style={styles.bowlCard}>
          <Image source={bowl.image} style={styles.bowlImage} resizeMode="cover" />
          <View style={styles.bowlBody}>
            <View style={styles.bowlTopRow}>
              <Text style={styles.bowlTag}>{bowl.tag}</Text>
              <Text style={styles.bowlEta}>⚡ {bowl.eta}</Text>
            </View>
            <Text style={styles.bowlName}>{bowl.name}</Text>
            <Text style={styles.bowlMeta}>
              {bowl.pet} • {bowl.kcal}
            </Text>
            <View style={styles.bowlBottomRow}>
              <Text style={styles.price}>₹{bowl.price}</Text>
              <TouchableOpacity
                style={styles.orderBtn}
                onPress={() => onOrderBowl(bowl)}
                activeOpacity={0.85}
              >
                <Text style={styles.orderBtnText}>Order • 30 Min</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}

      {/* Weekend Tier-1 Pet Events (Target Audience Hobby!) */}
      <View style={[styles.sectionHeader, { marginTop: 22 }]}>
        <Text style={styles.sectionTitle}>Tier-1 Pet Events</Text>
        <Text style={styles.sectionBadge}>VIP PAW PASS</Text>
      </View>

      {cityEvents.map((evt) => {
        const joined = rsvpedEvents.includes(evt.id);
        return (
          <View key={evt.id} style={styles.eventCard}>
            <View style={styles.eventTop}>
              <Text style={styles.eventCity}>
                {evt.city.toUpperCase()} · {evt.date}
              </Text>
              <Text style={styles.eventSpots}>{evt.spots}</Text>
            </View>
            <Text style={styles.eventTitle}>{evt.title}</Text>
            <Text style={styles.eventSub}>
              📍 {evt.venue} • {evt.perk}
            </Text>
            <TouchableOpacity
              style={[styles.rsvpBtn, joined && styles.rsvpBtnActive]}
              onPress={() => onToggleEvent(evt.id)}
            >
              <Text style={[styles.rsvpBtnText, joined && styles.rsvpBtnTextActive]}>
                {joined ? '✓ Paw Pass Reserved' : 'Reserve Free Paw Pass'}
              </Text>
            </TouchableOpacity>
          </View>
        );
      })}

      {/* Cross-Banner to Credit & Pet Care Loans */}
      <TouchableOpacity
        style={styles.financeBanner}
        onPress={() => onSwitchTab('loan')}
        activeOpacity={0.88}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.kicker}>PET360 GOLD FINANCE</Text>
          <Text style={styles.financeTitle}>
            Pre-Approved Pet Care Loan Up To ₹5,00,000
          </Text>
          <Text style={styles.financeSub}>
            Zero-cost vet EMI &amp; annual meal plans unlocked with your credit score.
          </Text>
        </View>
        <View style={styles.arrowCircle}>
          <Text style={styles.arrowText}>→</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.black },
  content: { padding: 18, paddingBottom: 32 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  brandGroup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  miniLogo: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.gold,
    backgroundColor: COLORS.obsidian,
  },
  brandName: { fontSize: 21, fontWeight: '800', color: COLORS.white },
  gold: { color: COLORS.gold },
  subCity: { fontSize: 12, color: COLORS.ivoryMuted, marginTop: 1 },
  creditChip: {
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  creditChipText: { color: COLORS.goldBright, fontSize: 12, fontWeight: '700' },

  cityScroll: { marginBottom: 16 },
  cityRow: { gap: 8 },
  cityPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.obsidian,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cityPillActive: {
    backgroundColor: COLORS.gold,
    borderColor: COLORS.gold,
  },
  cityText: { color: COLORS.ivoryMuted, fontSize: 12.5, fontWeight: '600' },
  cityTextActive: { color: COLORS.black, fontWeight: '800' },

  heroCard: {
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: COLORS.obsidian,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    marginBottom: 16,
  },
  heroImage: { width: '100%', height: 175 },
  heroOverlay: { padding: 16, backgroundColor: COLORS.obsidian },
  heroTag: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  heroTagText: { color: COLORS.goldBright, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  heroTitle: { fontSize: 22, fontWeight: '800', color: COLORS.white },
  heroSub: { fontSize: 13, color: COLORS.ivoryMuted, marginTop: 4, lineHeight: 19 },

  trackerCard: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    padding: 16,
    marginBottom: 22,
  },
  trackerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  kicker: { fontSize: 10, fontWeight: '800', color: COLORS.gold, letterSpacing: 1.3 },
  trackerItem: { fontSize: 15.5, fontWeight: '700', color: COLORS.white, marginTop: 3 },
  trackerMeta: { fontSize: 12, color: COLORS.ivoryMuted, marginTop: 2 },
  etaBadge: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  etaText: { color: COLORS.black, fontWeight: '800', fontSize: 12 },
  progressTrack: {
    height: 6,
    backgroundColor: COLORS.charcoal,
    borderRadius: 6,
    marginVertical: 12,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: 6 },
  trackerFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  riderText: { fontSize: 12, color: COLORS.silverMuted },
  stepBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
  },
  stepBtnText: { color: COLORS.goldBright, fontSize: 11.5, fontWeight: '700' },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 19, fontWeight: '800', color: COLORS.white },
  sectionBadge: { fontSize: 10.5, fontWeight: '700', color: COLORS.gold, letterSpacing: 1.1 },

  bowlCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.obsidian,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: 12,
  },
  bowlImage: { width: 108, height: '100%', minHeight: 118 },
  bowlBody: { flex: 1, padding: 12, justifyContent: 'space-between' },
  bowlTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bowlTag: { fontSize: 10, fontWeight: '800', color: COLORS.gold, letterSpacing: 0.8 },
  bowlEta: { fontSize: 11, color: COLORS.ivoryMuted, fontWeight: '600' },
  bowlName: { fontSize: 15, fontWeight: '700', color: COLORS.white, marginTop: 4 },
  bowlMeta: { fontSize: 12, color: COLORS.silverMuted, marginTop: 2 },
  bowlBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  price: { fontSize: 17, fontWeight: '800', color: COLORS.white },
  orderBtn: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 10,
  },
  orderBtnText: { color: COLORS.black, fontWeight: '800', fontSize: 12 },

  eventCard: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 12,
  },
  eventTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eventCity: { fontSize: 11, fontWeight: '800', color: COLORS.gold, letterSpacing: 0.9 },
  eventSpots: { fontSize: 11, color: COLORS.silverMuted },
  eventTitle: { fontSize: 16, fontWeight: '700', color: COLORS.white, marginTop: 5 },
  eventSub: { fontSize: 12.5, color: COLORS.ivoryMuted, marginTop: 4 },
  rsvpBtn: {
    marginTop: 12,
    backgroundColor: COLORS.charcoal,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  rsvpBtnActive: {
    backgroundColor: COLORS.gold,
    borderColor: COLORS.gold,
  },
  rsvpBtnText: { color: COLORS.goldBright, fontWeight: '700', fontSize: 13 },
  rsvpBtnTextActive: { color: COLORS.black, fontWeight: '800' },

  financeBanner: {
    marginTop: 10,
    backgroundColor: COLORS.charcoal,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  financeTitle: { fontSize: 16, fontWeight: '800', color: COLORS.white, marginTop: 4 },
  financeSub: { fontSize: 12.5, color: COLORS.ivoryMuted, marginTop: 4, lineHeight: 18 },
  arrowCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: { color: COLORS.black, fontSize: 20, fontWeight: '800' },
});
