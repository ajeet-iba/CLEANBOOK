// 📁 FILE: src/screens/RatingScreen.js

import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import { useState } from 'react';

export default function RatingScreen({ navigation }) {
  const [rating,  setRating]  = useState(0);
  const [comment, setComment] = useState('');

  function handleSubmit() {
    if (rating === 0) { Alert.alert('Select a rating', 'Please tap a star to rate.'); return; }
    Alert.alert('Thank you!', 'Your rating has been submitted.', [
      { text: 'OK', onPress: () => navigation.navigate('Booking') }
    ]);
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>✓</Text>
        <Text style={styles.title}>Room 312 has been cleaned!</Text>
        <Text style={styles.sub}>Rehan Khan marked the job done at 10:42 AM</Text>

        <Text style={styles.label}>How was the service?</Text>
        <View style={styles.stars}>
          {[1,2,3,4,5].map(n => (
            <TouchableOpacity key={n} onPress={() => setRating(n)}>
              <Text style={[styles.star, n <= rating && styles.starLit]}>★</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.input}
          placeholder="Tell us what went well or what could be improved…"
          placeholderTextColor="#aaa"
          multiline
          value={comment}
          onChangeText={setComment}
        />

        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
          <Text style={styles.btnText}>Submit rating</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.reportTitle}>Report an issue</Text>
      {['Room not properly cleaned', 'Staff was late', 'Staff marked done early'].map(issue => (
        <TouchableOpacity key={issue} style={styles.issueBtn} onPress={() => Alert.alert('Reported', `"${issue}" has been reported to the manager.`)}>
          <Text style={styles.issueBtnText}>{issue}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#fff', padding: 20 },
  card:        { backgroundColor: '#fafafa', borderRadius: 12, borderWidth: 1, borderColor: '#e0e0e0', padding: 20, alignItems: 'center', marginBottom: 20 },
  icon:        { fontSize: 36, color: '#1D9E75', marginBottom: 8 },
  title:       { fontSize: 16, fontWeight: '600', color: '#111', marginBottom: 4, textAlign: 'center' },
  sub:         { fontSize: 12, color: '#888', marginBottom: 16, textAlign: 'center' },
  label:       { fontSize: 13, color: '#555', marginBottom: 10 },
  stars:       { flexDirection: 'row', gap: 8, marginBottom: 16 },
  star:        { fontSize: 32, color: '#ddd' },
  starLit:     { color: '#EF9F27' },
  input:       { width: '100%', borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 10, padding: 12, fontSize: 13, color: '#111', height: 80, textAlignVertical: 'top' },
  btn:         { backgroundColor: '#1D9E75', borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 16, width: '100%' },
  btnText:     { color: '#fff', fontSize: 14, fontWeight: '600' },
  reportTitle: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 8 },
  issueBtn:    { borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 8, padding: 12, marginBottom: 8 },
  issueBtnText:{ fontSize: 13, color: '#555' },
});