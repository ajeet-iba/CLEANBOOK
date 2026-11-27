// 📁 FILE: src/screens/BookingScreen.js

import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useState } from 'react';

const STAFF = [
  { id: '1', name: 'Ali Kareem',     initials: 'AK', rooms: 47, rating: 4.8, status: 'available' },
  { id: '2', name: 'Tariq Mehmood',  initials: 'TM', rooms: 39, rating: 4.6, status: 'available' },
  { id: '3', name: 'Imran Raza',     initials: 'IR', rooms: 52, rating: 4.9, status: 'busy' },
  { id: '4', name: 'Rehan Khan',     initials: 'RK', rooms: 31, rating: 4.5, status: 'available' },
];

const SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM'];

export default function BookingScreen({ navigation }) {
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [selectedSlot,  setSelectedSlot]  = useState(null);

  function handleBook() {
    if (!selectedSlot) {
      Alert.alert('Select a time', 'Please select a time slot first.');
      return;
    }
    Alert.alert(
      'Booking sent!',
      selectedStaff
        ? `Request sent to ${selectedStaff.name} for ${selectedSlot}`
        : `Broadcast sent to all available staff for ${selectedSlot}`,
      [{ text: 'OK', onPress: () => navigation.navigate('Status') }]
    );
  }

  return (
    <ScrollView style={styles.container}>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>3</Text>
          <Text style={styles.statLabel}>Available</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statNum, { color: '#EF9F27' }]}>1</Text>
          <Text style={styles.statLabel}>Busy</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>312</Text>
          <Text style={styles.statLabel}>Your room</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Select staff (optional)</Text>
      <Text style={styles.sectionSub}>Leave unselected to broadcast to all available staff</Text>

      {STAFF.map(s => (
        <TouchableOpacity
          key={s.id}
          style={[styles.staffCard, selectedStaff?.id === s.id && styles.staffCardSelected, s.status === 'busy' && styles.staffCardBusy]}
          onPress={() => {
            if (s.status === 'busy') { Alert.alert('Staff busy', `${s.name} is currently cleaning another room.`); return; }
            setSelectedStaff(selectedStaff?.id === s.id ? null : s);
          }}
        >
          <View style={[styles.avatar, s.status === 'busy' && styles.avatarBusy]}>
            <Text style={styles.avatarText}>{s.initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.staffName}>{s.name}</Text>
            <Text style={styles.staffStats}>{s.rooms} rooms · ⭐ {s.rating}</Text>
          </View>
          <View style={[styles.pill, s.status === 'busy' && styles.pillBusy]}>
            <Text style={[styles.pillText, s.status === 'busy' && styles.pillTextBusy]}>
              {s.status === 'available' ? 'Available' : 'Busy'}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      <Text style={styles.sectionTitle}>Select time slot</Text>
      <View style={styles.slotsGrid}>
        {SLOTS.map(slot => (
          <TouchableOpacity
            key={slot}
            style={[styles.slot, selectedSlot === slot && styles.slotSelected]}
            onPress={() => setSelectedSlot(slot)}
          >
            <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextSelected]}>{slot}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleBook}>
        <Text style={styles.btnText}>
          {selectedStaff ? `Book ${selectedStaff.name}` : '📢 Broadcast to all staff'}
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: '#fff', padding: 20 },
  statsRow:       { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statBox:        { flex: 1, backgroundColor: '#f5f5f5', borderRadius: 10, padding: 12, alignItems: 'center' },
  statNum:        { fontSize: 20, fontWeight: '700', color: '#1D9E75' },
  statLabel:      { fontSize: 11, color: '#888', marginTop: 2 },
  sectionTitle:   { fontSize: 14, fontWeight: '600', color: '#111', marginBottom: 4 },
  sectionSub:     { fontSize: 12, color: '#aaa', marginBottom: 12 },
  staffCard:      { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#e0e0e0', marginBottom: 10 },
  staffCardSelected: { borderColor: '#1D9E75', borderWidth: 2 },
  staffCardBusy:  { opacity: 0.6 },
  avatar:         { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E1F5EE', alignItems: 'center', justifyContent: 'center' },
  avatarBusy:     { backgroundColor: '#FAEEDA' },
  avatarText:     { fontSize: 13, fontWeight: '600', color: '#0F6E56' },
  staffName:      { fontSize: 14, fontWeight: '500', color: '#111' },
  staffStats:     { fontSize: 12, color: '#888', marginTop: 2 },
  pill:           { backgroundColor: '#E1F5EE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
  pillBusy:       { backgroundColor: '#FAEEDA' },
  pillText:       { fontSize: 11, fontWeight: '500', color: '#0F6E56' },
  pillTextBusy:   { color: '#854F0B' },
  slotsGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8, marginBottom: 20 },
  slot:           { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: '#e0e0e0' },
  slotSelected:   { backgroundColor: '#1D9E75', borderColor: '#1D9E75' },
  slotText:       { fontSize: 13, color: '#555' },
  slotTextSelected: { color: '#fff', fontWeight: '500' },
  btn:            { backgroundColor: '#1D9E75', borderRadius: 10, padding: 16, alignItems: 'center', marginBottom: 40 },
  btnText:        { color: '#fff', fontSize: 15, fontWeight: '600' },
});