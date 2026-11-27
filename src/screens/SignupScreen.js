// 📁 FILE: src/screens/SignupScreen.js

import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert
} from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

export default function SignupScreen({ navigation }) {
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [erp,      setErp]      = useState('');
  const [room,     setRoom]     = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);

  async function handleSignup() {
    if (!name || !email || !erp || !room || !password) {
      Alert.alert('Missing fields', 'Please fill all fields.');
      return;
    }
    if (!email.endsWith('@iba.edu.pk')) {
      Alert.alert('Invalid email', 'Please use your IBA university email ending in @iba.edu.pk');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Weak password', 'Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      // Step 1 — create the account in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      // Step 2 — save student details in Firestore database
      await setDoc(doc(db, 'students', uid), {
        name,
        email,
        erp,
        room,
        role: 'student',
        createdAt: new Date().toISOString(),
      });

      Alert.alert('Account created!', 'Welcome to CleanBook.', [
        { text: 'OK', onPress: () => navigation.replace('Booking') }
      ]);
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        Alert.alert('Already registered', 'This email already has an account. Please sign in.');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('Invalid email', 'Please enter a valid email address.');
      } else {
        Alert.alert('Error', error.message);
      }
    }
    setLoading(false);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.sub}>IBA Boys Hostel — use your university email</Text>

      <Text style={styles.label}>Full name</Text>
      <TextInput
        style={styles.input}
        placeholder="Ahmed Raza"
        placeholderTextColor="#aaa"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>University email</Text>
      <TextInput
        style={styles.input}
        placeholder="s04521@iba.edu.pk"
        placeholderTextColor="#aaa"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>ERP / Roll number</Text>
      <TextInput
        style={styles.input}
        placeholder="04521"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={erp}
        onChangeText={setErp}
      />

      <Text style={styles.label}>Room number</Text>
      <TextInput
        style={styles.input}
        placeholder="312"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={room}
        onChangeText={setRoom}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="••••••••"
        placeholderTextColor="#aaa"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={[styles.btn, loading && styles.btnDisabled]}
        onPress={handleSignup}
        disabled={loading}
      >
        <Text style={styles.btnText}>
          {loading ? 'Creating account...' : 'Create account'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.linkText}>
          Already have an account? <Text style={styles.linkBold}>Sign in →</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:   { padding: 28, backgroundColor: '#fff', flexGrow: 1 },
  title:       { fontSize: 24, fontWeight: '700', color: '#111', marginTop: 60, marginBottom: 4 },
  sub:         { fontSize: 13, color: '#888', marginBottom: 24 },
  label:       { fontSize: 13, color: '#555', marginBottom: 4, marginTop: 12 },
  input:       { borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 10, padding: 13, fontSize: 14, color: '#111', backgroundColor: '#fafafa' },
  btn:         { backgroundColor: '#1D9E75', borderRadius: 10, padding: 15, alignItems: 'center', marginTop: 24 },
  btnDisabled: { backgroundColor: '#aaa' },
  btnText:     { color: '#fff', fontSize: 15, fontWeight: '600' },
  linkText:    { textAlign: 'center', marginTop: 16, fontSize: 13, color: '#888' },
  linkBold:    { color: '#1D9E75', fontWeight: '600' },
});