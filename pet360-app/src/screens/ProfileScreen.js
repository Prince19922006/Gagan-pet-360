import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Switch,
} from 'react-native';
import { COLORS, PET_EVENTS } from '../theme';

export default function ProfileScreen({
  userPhone,
  selectedCity,
  creditScore,
  activeOrder,
  approvedLoans,
  rsvpedEvents,
  onLogout,
}) {
  const [pets, setPets] = useState([
    { id: 'p1', name: 'Bruno', breed: 'Golden Retriever • 4 yrs', diet: 'Wild Salmon & Flax' },
    { id: 'p2', name: 'Milo', breed: 'Persian Cat • 3 yrs', diet: 'Hydra-Rich Tuna Pate' },
  ]);
  const [newPetName, setNewPetName] = useState('');
  const [addingPet, setAddingPet] = useState(false);
  const [eventAlerts, setEventAlerts] = useState(true);
  const [deliveryAlerts, setDeliveryAlerts] = useState(true);

  const handleAddPet = () => {
    if (!newPetName.trim()) return;
    setPets([
      ...pets,
      {
        id: 'p' + Date.now(),
        name: newPetName.trim(),
        breed: 'Urban Companion • Vet Checked',
        diet: 'Poached Chicken & Pumpkin',
      },
    ]);
    setNewPetName('');
    setAddingPet(false);
  };

  const myEvents = PET_EVENTS.filter((e) => rsvpedEvents.includes(e.id));

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Luxury Gold Member Card */}
      <View style={styles.memberCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>P3</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.tierPill}>
            <Text style={styles.tierText}>PET360 BLACK &amp; GOLD MEMBER</Text>
          </View>
          <Text style={styles.memberName}>Urban Pet Parent</Text>
          <Text style={styles.memberPhone}>
            +91 {userPhone} • {selectedCity}
          </Text>
        </View>
      </View>

      {/* Quick KPI Strip */}
      <View style={styles.kpiRow}>
        <View style={styles.kpiBox}>
          <Text style={styles.kpiNum}>{creditScore}</Text>
          <Text style={styles.kpiLabel}>Credit Score</Text>
        </View>
        <View style={styles.kpiBox}>
          <Text style={styles.kpiNum}>{approvedLoans.length}</Text>
          <Text style={styles.kpiLabel}>Active Loans</Text>
        </View>
        <View style={styles.kpiBox}>
          <Text style={styles.kpiNum}>{myEvents.length}</Text>
          <Text style={styles.kpiLabel}>Event Passes</Text>
        </View>
      </View>

      {/* My Pets Section */}
      <View style={styles.secHeader}>
        <Text style={styles.secTitle}>My Pets ({pets.length})</Text>
        <TouchableOpacity onPress={() => setAddingPet(!addingPet)}>
          <Text style={styles.goldLink}>{addingPet ? 'Cancel' : '+ Add Pet'}</Text>
        </TouchableOpacity>
      </View>

      {addingPet ? (
        <View style={styles.addRow}>
          <TextInput
            style={styles.input}
            value={newPetName}
            onChangeText={setNewPetName}
            placeholder="Pet's name (e.g. Zoe)"
            placeholderTextColor={COLORS.silverMuted}
          />
          <TouchableOpacity style={styles.saveBtn} onPress={handleAddPet}>
            <Text style={styles.saveBtnText}>Save</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {pets.map((pet) => (
        <View key={pet.id} style={styles.infoCard}>
          <Text style={styles.cardTitle}>🐾 {pet.name}</Text>
          <Text style={styles.cardSub}>{pet.breed}</Text>
          <Text style={styles.cardGold}>Fav 30-Min Bowl: {pet.diet}</Text>
        </View>
      ))}

      {/* Active Order */}
      <Text style={[styles.secTitle, { marginTop: 18, marginBottom: 10 }]}>
        Latest 30-Min Order
      </Text>
      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>{activeOrder.name}</Text>
        <Text style={styles.cardSub}>
          Order {activeOrder.id} • ₹{activeOrder.price} • Cold-Chain Active
        </Text>
      </View>

      {/* Approved Loans */}
      <Text style={[styles.secTitle, { marginTop: 18, marginBottom: 10 }]}>
        Pet360 Loans ({approvedLoans.length})
      </Text>
      {approvedLoans.length === 0 ? (
        <View style={styles.infoCard}>
          <Text style={styles.cardSub}>
            No active loans yet. Visit the Loan tab to check your ₹5,00,000 instant offer.
          </Text>
        </View>
      ) : (
        approvedLoans.map((ln) => (
          <View key={ln.id} style={styles.infoCard}>
            <Text style={styles.cardTitle}>
              {ln.purpose} • ₹{ln.amount.toLocaleString('en-IN')}
            </Text>
            <Text style={styles.cardSub}>
              Ref {ln.id} • EMI ₹{ln.emi.toLocaleString('en-IN')}/mo × {ln.months}M
            </Text>
            <Text style={styles.cardGold}>Status: {ln.status}</Text>
          </View>
        ))
      )}

      {/* Reserved Pet Events */}
      <Text style={[styles.secTitle, { marginTop: 18, marginBottom: 10 }]}>
        Reserved Pet Event Passes ({myEvents.length})
      </Text>
      {myEvents.length === 0 ? (
        <View style={styles.infoCard}>
          <Text style={styles.cardSub}>
            No Paw Passes reserved yet. RSVP to weekend pet events on the Home tab!
          </Text>
        </View>
      ) : (
        myEvents.map((ev) => (
          <View key={ev.id} style={styles.infoCard}>
            <Text style={styles.cardTitle}>🎟️ {ev.title}</Text>
            <Text style={styles.cardSub}>
              {ev.city} • {ev.date} • {ev.venue}
            </Text>
          </View>
        ))
      )}

      {/* Preferences */}
      <Text style={[styles.secTitle, { marginTop: 18, marginBottom: 10 }]}>
        Preferences
      </Text>
      <View style={styles.infoCard}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>30-Min Delivery Alerts</Text>
          <Switch
            value={deliveryAlerts}
            onValueChange={setDeliveryAlerts}
            trackColor={{ false: COLORS.graphite, true: COLORS.gold }}
            thumbColor={COLORS.white}
          />
        </View>
        <View style={[styles.switchRow, { marginTop: 12 }]}>
          <Text style={styles.switchLabel}>Weekend Tier-1 Pet Event Invites</Text>
          <Switch
            value={eventAlerts}
            onValueChange={setEventAlerts}
            trackColor={{ false: COLORS.graphite, true: COLORS.gold }}
            thumbColor={COLORS.white}
          />
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={onLogout}
        activeOpacity={0.85}
      >
        <Text style={styles.logoutText}>Sign Out of Pet360</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.black },
  content: { padding: 18, paddingBottom: 40 },
  memberCard: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: COLORS.black, fontSize: 22, fontWeight: '900' },
  tierPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.goldSoft,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 5,
  },
  tierText: { color: COLORS.goldBright, fontSize: 9.5, fontWeight: '800', letterSpacing: 1 },
  memberName: { fontSize: 19, fontWeight: '800', color: COLORS.white },
  memberPhone: { fontSize: 12.5, color: COLORS.ivoryMuted, marginTop: 2 },

  kpiRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  kpiBox: {
    flex: 1,
    backgroundColor: COLORS.obsidian,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    alignItems: 'center',
  },
  kpiNum: { fontSize: 21, fontWeight: '800', color: COLORS.goldBright },
  kpiLabel: { fontSize: 11, color: COLORS.ivoryMuted, marginTop: 2 },

  secHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  secTitle: { fontSize: 17, fontWeight: '800', color: COLORS.white },
  goldLink: { color: COLORS.goldBright, fontWeight: '700', fontSize: 13 },

  addRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  input: {
    flex: 1,
    height: 46,
    backgroundColor: COLORS.charcoal,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    paddingHorizontal: 14,
    color: COLORS.white,
    fontSize: 14,
  },
  saveBtn: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: 18,
    borderRadius: 12,
    justifyContent: 'center',
  },
  saveBtnText: { color: COLORS.black, fontWeight: '800', fontSize: 13.5 },

  infoCard: {
    backgroundColor: COLORS.obsidian,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 10,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.white },
  cardSub: { fontSize: 12.5, color: COLORS.ivoryMuted, marginTop: 3 },
  cardGold: { fontSize: 12, color: COLORS.goldBright, fontWeight: '600', marginTop: 5 },

  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  switchLabel: { color: COLORS.white, fontSize: 14, fontWeight: '600' },

  logoutBtn: {
    marginTop: 18,
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1,
    borderColor: COLORS.danger,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: { color: COLORS.danger, fontWeight: '800', fontSize: 15 },
});
