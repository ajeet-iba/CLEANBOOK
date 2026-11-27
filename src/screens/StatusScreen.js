// 📁 FILE: src/screens/StatusScreen.js

import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const BOOKINGS = [
  { id: '1', room: 'Room 312', staff: 'Rehan Khan', time: '10:00 AM', status: 'On the way', eta: '~6 min' },
  { id: '2', room: 'Room 312', staff: 'Ali Kareem', time: '2:00 PM',  status: 'Completed',  eta: null },
];

export default function StatusScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      {BOOKINGS.map(b => (
        <View key={b.id} style={styles.card}>
          <View style={styles.cardTop}>
            <View>
              <Text style={styles.room}>{b.room}</Text>
              <Text style={styles.detail}>{b.time} · {b.staff}</Text>
            </View>
            <View style={[styles.pill, b.status === 'Completed' && styles.pillDone]}>
              <Text style={[styles.pillText, b.status === 'Completed' && styles.pillTextDone]}>{b.status}</Text>
            </View>
          </View>
          {b.eta && <Text style={styles.eta}>⏱ ETA {b.eta}</Text>}
          {b.status === 'Completed' && (
            <TouchableOpacity style={styles.rateBtn} onPress={() => navigation.navigate('Rating')}>
              <Text style={styles.rateBtnText}>Rate this service ⭐</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#fff', padding: 20 },
  card:         { backgroundColor: '#fafafa', borderRadius: 12, borderWidth: 1, borderColor: '#e0e0e0', padding: 16, marginBottom: 12 },
  cardTop:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  room:         { fontSize: 15, fontWeight: '600', color: '#111' },
  detail:       { fontSize: 12, color: '#888', marginTop: 2 },
  pill:         { backgroundColor: '#E1F5EE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
  pillDone:     { backgroundColor: '#f0f0f0' },
  pillText:     { fontSize: 11, fontWeight: '500', color: '#0F6E56' },
  pillTextDone: { color: '#888' },
  eta:          { fontSize: 13, color: '#555' },
  rateBtn:      { marginTop: 10, backgroundColor: '#1D9E75', borderRadius: 8, padding: 10, alignItems: 'center' },
  rateBtnText:  { color: '#fff', fontSize: 13, fontWeight: '500' },
});